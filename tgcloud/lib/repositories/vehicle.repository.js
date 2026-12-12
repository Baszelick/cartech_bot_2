import { db } from 'sdk';
import { eq } from 'sdk/db';
import { vehicles } from '../../schema.js';
import { definedValues } from './defined-values.js';
export class VehicleRepository {
    async findById(id) {
        const result = await db.select().from(vehicles).where(eq(vehicles.id, id)).get();
        return result ?? null;
    }
    async findByVin(vin) {
        const result = await db.select().from(vehicles).where(eq(vehicles.vin, vin)).get();
        return result ?? null;
    }
    async findAll() {
        const result = await db.select().from(vehicles).all();
        return result;
    }
    async create(dto) {
        const values = definedValues({
            vin: dto.vin,
            brand: dto.brand,
            model: dto.model,
            location: dto.location,
        });
        const result = await db.insert(vehicles).values(values)
            .onConflictDoNothing({ target: vehicles.vin }).returning();
        if (result.length)
            return result[0];
        // Another request may have inserted this VIN after the service's lookup.
        const existing = await this.findByVin(dto.vin);
        if (existing)
            return existing;
        throw new Error('Не удалось создать Vehicle');
    }
    async update(id, dto) {
        const values = definedValues({
            brand: dto.brand,
            model: dto.model,
            location: dto.location,
            updatedAt: new Date(),
        });
        const result = await db.update(vehicles).set(values).where(eq(vehicles.id, id)).returning();
        return result[0] ?? null;
    }
}
