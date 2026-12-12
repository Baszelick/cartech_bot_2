import { db } from 'sdk';
import { eq } from 'sdk/db';
import { accessories } from '../../schema.js';
import { definedValues } from './defined-values.js';
export class AccessoriesRepository {
    async findById(id) {
        const result = await db.select().from(accessories).where(eq(accessories.id, id)).get();
        return result ?? null;
    }
    async findByVehicleId(vehicleId) {
        const result = await db.select().from(accessories).where(eq(accessories.vehicleId, vehicleId)).get();
        return result ?? null;
    }
    async findAll() {
        const result = await db.select().from(accessories).all();
        return result;
    }
    async create(dto) {
        const values = definedValues({
            vehicleId: dto.vehicleId,
            status: dto.status,
            updatedBy: dto.updatedBy,
        });
        const result = await db.insert(accessories).values(values).returning();
        if (!result.length)
            throw new Error('Не удалось создать Accessories');
        return result[0];
    }
    async update(id, dto) {
        const values = definedValues({
            vehicleId: dto.vehicleId,
            status: dto.status,
            updatedBy: dto.updatedBy,
            updatedAt: new Date(),
        });
        const result = await db.update(accessories).set(values).where(eq(accessories.id, id)).returning();
        return result[0] ?? null;
    }
}
