import { db } from 'sdk';
import { eq } from 'sdk/db';
import { pso } from '../../schema.js';
import { definedValues } from './defined-values.js';
export class PsoRepository {
    async findById(id) {
        const result = await db.select().from(pso).where(eq(pso.id, id)).get();
        return result ?? null;
    }
    async findByVehicleId(vehicleId) {
        const result = await db.select().from(pso).where(eq(pso.vehicleId, vehicleId)).get();
        return result ?? null;
    }
    async findAll() {
        const result = await db.select().from(pso).all();
        return result;
    }
    async create(dto) {
        const values = definedValues({
            vehicleId: dto.vehicleId,
            status: dto.status,
            updatedBy: dto.updatedBy,
        });
        const result = await db.insert(pso).values(values).returning();
        if (!result.length)
            throw new Error('Не удалось создать Pso');
        return result[0];
    }
    async update(id, dto) {
        const values = definedValues({
            vehicleId: dto.vehicleId,
            status: dto.status,
            updatedBy: dto.updatedBy,
            updatedAt: new Date(),
        });
        const result = await db.update(pso).set(values).where(eq(pso.id, id)).returning();
        return result[0] ?? null;
    }
}
