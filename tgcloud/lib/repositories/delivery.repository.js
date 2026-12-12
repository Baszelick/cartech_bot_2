import { db } from 'sdk';
import { eq, sql } from 'sdk/db';
import { deliveries } from '../../schema.js';
import { definedValues } from './defined-values.js';
import { DeliveryStatus } from '../domain/deliveries/delivery-status.js';
export class DeliveryRepository {
    async findById(id) {
        const result = await db.select().from(deliveries).where(eq(deliveries.id, id)).get();
        return result ?? null;
    }
    async findByVehicleId(vehicleId) {
        const result = await db.select().from(deliveries).where(eq(deliveries.vehicleId, vehicleId)).all();
        return result;
    }
    async findActiveByVehicleId(vehicleId) {
        const result = await db.select().from(deliveries).where(sql `${deliveries.vehicleId} = ${vehicleId} AND ${deliveries.status} IN (${DeliveryStatus.SCHEDULED}, ${DeliveryStatus.READY})`).get();
        return result ?? null;
    }
    async findAll() {
        const result = await db.select().from(deliveries).all();
        return result;
    }
    async create(dto) {
        const values = definedValues({
            vehicleId: dto.vehicleId,
            scheduledAt: dto.scheduledAt,
            status: dto.status,
            requiresAccessories: dto.requiresAccessories,
            requiresTireService: dto.requiresTireService,
            comment: dto.comment,
            createdBy: dto.createdBy,
        });
        const result = await db.insert(deliveries).values(values).returning();
        if (!result.length)
            throw new Error('Не удалось создать Delivery');
        return result[0];
    }
    async update(id, dto) {
        const values = definedValues({
            scheduledAt: dto.scheduledAt,
            status: dto.status,
            requiresAccessories: dto.requiresAccessories,
            requiresTireService: dto.requiresTireService,
            comment: dto.comment,
            createdBy: dto.createdBy,
            updatedAt: new Date(),
        });
        const result = await db.update(deliveries).set(values).where(eq(deliveries.id, id)).returning();
        return result[0] ?? null;
    }
}
