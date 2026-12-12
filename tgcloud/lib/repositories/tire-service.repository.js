import { db } from 'sdk';
import { eq } from 'sdk/db';
import { tireService } from '../../schema.js';
import { definedValues } from './defined-values.js';
export class TireServiceRepository {
    async findById(id) {
        const result = await db.select().from(tireService).where(eq(tireService.id, id)).get();
        return result ?? null;
    }
    async findByVehicleId(vehicleId) {
        const result = await db.select().from(tireService).where(eq(tireService.vehicleId, vehicleId)).get();
        return result ?? null;
    }
    async findAll() {
        const result = await db.select().from(tireService).all();
        return result;
    }
    async create(dto) {
        const values = definedValues({
            vehicleId: dto.vehicleId,
            status: dto.status,
            updatedBy: dto.updatedBy,
        });
        const result = await db.insert(tireService).values(values).returning();
        if (!result.length)
            throw new Error('Не удалось создать TireService');
        return result[0];
    }
    async update(id, dto) {
        const values = definedValues({
            vehicleId: dto.vehicleId,
            status: dto.status,
            updatedBy: dto.updatedBy,
            updatedAt: new Date(),
        });
        const result = await db.update(tireService).set(values).where(eq(tireService.id, id)).returning();
        return result[0] ?? null;
    }
}
