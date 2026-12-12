import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TransportService } from '../../tgcloud/lib/services/transport.service.js';

function setup() {
  const state = { role: 'ADMIN', active: true, location: 'PARGOLOVO', rows: [], deliveries: [], writes: 0 };
  const repo = {
    async findById(id) { return state.rows.find(t => t.id === id) ?? null; },
    async findPendingByVehicleId(id) { return state.rows.find(t => t.vehicleId === id && t.status === 'PENDING') ?? null; },
    async findByDeliveryId(id) { return state.rows.filter(t => t.deliveryId === id); },
    async findPending() { return state.rows.filter(t => t.status === 'PENDING'); },
    async create(dto) {
      if (state.rows.some(t => t.vehicleId === dto.vehicleId && t.status === 'PENDING')) throw new Error('unique');
      const row = { id: state.rows.length + 1, createdAt: new Date(0), deliveredAt: null, ...dto };
      state.rows.push(row); state.writes++; return row;
    },
    async updatePending(id, deliveryId, dto) {
      const row = await this.findById(id);
      if (!row || row.status !== 'PENDING' || row.deliveryId !== deliveryId) return null;
      if (state.deliveries.some(d => d.id === deliveryId && d.status !== 'CANCELLED')) return null;
      Object.assign(row, dto); state.writes++; return row;
    },
  };
  const vehicle = { async getById(id) { return { id, location: state.location }; }, async getOrCreate() { return this.getById(1); } };
  const service = new TransportService(repo, { async findById(id) { return state.deliveries.find(d => d.id === id) ?? null; } }, vehicle,
    { async getProfile() { return { id: 7, role: state.role, isActive: state.active }; } });
  return { state, service, repo };
}
test('standalone creation, reuse, V27, authorization and concurrent insertion', async () => {
  const {state, service} = setup();
  state.role = 'DRIVER'; await assert.rejects(service.createStandalone({}, 1), {code:'ACCESS_DENIED'});
  state.role = 'ADMIN'; state.active = false; await assert.rejects(service.getQueue(1), {code:'USER_INACTIVE'}); state.active = true;
  const rows = await Promise.all([service.createStandalone({},1),service.createStandalone({},1)]);
  assert.equal(rows[0].id,rows[1].id); assert.equal(state.rows.length,1); assert.equal(rows[0].createdBy,7);
  state.location='V27'; assert.equal(await service.createStandalone({},1),null);
});
test('binding standalone, cancellation detaches, automatic cancellation preserves completed', async () => {
  const {state,service,repo}=setup();
  const row=await service.createStandalone({},1);
  const d={id:1,vehicleId:1,status:'SCHEDULED',createdBy:7,scheduledAt:new Date(1)}; state.deliveries.push(d);
  assert.equal((await service.ensureForDelivery(d)).id,row.id); assert.equal(row.isStandalone,true);
  await assert.rejects(service.cancel(row.id,1),{code:'TRANSPORT_DELIVERY_CONFLICT'});
  d.status='CANCELLED'; await service.onDeliveryCancelled(1); assert.equal(row.deliveryId,null); assert.equal(row.status,'PENDING');
  await service.cancel(row.id,1); assert.equal(row.status,'CANCELLED');
  d.status='READY'; const auto=await service.ensureForDelivery(d); assert.equal(auto.isStandalone,false);
  d.status='CANCELLED'; await service.onDeliveryCancelled(1); assert.equal(auto.status,'CANCELLED');
  auto.status='DELIVERED'; await service.onDeliveryCancelled(1); assert.equal(auto.status,'DELIVERED');
});
test('completion blocked without writes; delivered is idempotent', async () => {
  const {state,service}=setup(); const row=await service.createStandalone({},1); const writes=state.writes;
  await assert.rejects(service.markDelivered(row.id,1),{code:'TRANSPORT_COMPLETION_UNAVAILABLE'}); assert.equal(state.writes,writes);
  row.status='DELIVERED'; assert.equal(await service.markDelivered(row.id,1),row); assert.equal(state.writes,writes);
  row.status='CANCELLED'; await assert.rejects(service.markDelivered(row.id,1),{code:'TRANSPORT_CANCELLED'});
  await assert.rejects(service.getById(99),{code:'TRANSPORT_NOT_FOUND'});
});
test('queue prioritizes active deliveries and breaks ties by id', async () => {
 const {state,service}=setup();
 state.deliveries=[{id:1,status:'READY',scheduledAt:new Date(5)}];
 state.rows=[{id:3,vehicleId:3,status:'PENDING',deliveryId:null,createdAt:new Date(0)}, {id:2,vehicleId:2,status:'PENDING',deliveryId:1,createdAt:new Date(0)}, {id:1,vehicleId:1,status:'PENDING',deliveryId:null,createdAt:new Date(0)}];
 assert.deepEqual((await service.getQueue(1)).map(x=>x.transport.id),[2,1,3]);
});
