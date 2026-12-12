import { db } from 'sdk';
import { eq, sql } from 'sdk/db';
import { transports } from '../../schema.js';
import { definedValues } from './defined-values.js';
import { TransportStatus } from '../domain/transports/transport-status.js';
export class TransportRepository {
    async updatePending(id, deliveryId, dto) {
        const values = definedValues({ deliveryId: dto.deliveryId, status: dto.status });
        const result = await db.update(transports).set(values).where(sql `
      ${transports.id} = ${id} AND ${transports.status} = ${TransportStatus.PENDING}
      AND ${transports.deliveryId} IS ${deliveryId}
      AND NOT EXISTS (SELECT 1 FROM deliveries WHERE id = ${deliveryId} AND status != 'CANCELLED')
    `).returning();
        return result[0] ?? null;
    }
    async findById(id) {
        const result = await db.select().from(transports).where(eq(transports.id, id)).get();
        return result ?? null;
    }
    async findByVehicleId(vehicleId) {
        const result = await db.select().from(transports).where(eq(transports.vehicleId, vehicleId)).all();
        return result;
    }
    async findPendingByVehicleId(vehicleId) {
        const result = await db.select().from(transports).where(sql `${transports.vehicleId} = ${vehicleId} AND ${transports.status} = ${TransportStatus.PENDING}`).get();
        return result ?? null;
    }
    async findByDeliveryId(deliveryId) {
        const result = await db.select().from(transports).where(eq(transports.deliveryId, deliveryId)).all();
        return result;
    }
    async findPending() {
        const result = await db.select().from(transports).where(eq(transports.status, TransportStatus.PENDING)).all();
        return result;
    }
    async create(dto) {
        const values = definedValues({
            vehicleId: dto.vehicleId,
            deliveryId: dto.deliveryId,
            isStandalone: dto.isStandalone,
            status: dto.status,
            createdBy: dto.createdBy,
            deliveredAt: dto.deliveredAt,
        });
        const result = await db.insert(transports).values(values).returning();
        if (!result.length)
            throw new Error('Не удалось создать Transport');
        return result[0];
    }
    async update(id, dto) {
        const values = definedValues({
            vehicleId: dto.vehicleId,
            deliveryId: dto.deliveryId,
            status: dto.status,
            createdBy: dto.createdBy,
            deliveredAt: dto.deliveredAt,
        });
        if (Object.keys(values).length === 0)
            return await this.findById(id);
        const result = await db.update(transports).set(values).where(eq(transports.id, id)).returning();
        return result[0] ?? null;
    }
}
