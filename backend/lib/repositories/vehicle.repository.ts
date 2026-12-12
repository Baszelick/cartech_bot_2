import { db } from 'sdk';
import { eq } from 'sdk/db';
import { vehicles } from '../../schema.js';
import { Vehicle } from '../domain/vehicles/vehicle.js';
import { CreateVehicleDto } from '../domain/vehicles/create-vehicle.dto.js';
import { UpdateVehicleDto } from '../domain/vehicles/update-vehicle.dto.js';
import { definedValues } from './defined-values.js';

export class VehicleRepository {
  async findById(id: number): Promise<Vehicle | null> {
    const result = await db.select().from(vehicles).where(eq(vehicles.id, id)).get();
    return (result as Vehicle | null) ?? null;
  }

  async findByVin(vin: string): Promise<Vehicle | null> {
    const result = await db.select().from(vehicles).where(eq(vehicles.vin, vin)).get();
    return (result as Vehicle | null) ?? null;
  }

  async findAll(): Promise<Vehicle[]> {
    const result = await db.select().from(vehicles).all();
    return result as Vehicle[];
  }

  async create(dto: CreateVehicleDto): Promise<Vehicle> {
    const values = definedValues({
      vin: dto.vin,
      brand: dto.brand,
      model: dto.model,
      location: dto.location,
    });
    const result = await db.insert(vehicles).values(values)
      .onConflictDoNothing({ target: vehicles.vin }).returning();
    if (result.length) return result[0] as Vehicle;

    // Another request may have inserted this VIN after the service's lookup.
    const existing = await this.findByVin(dto.vin);
    if (existing) return existing;
    throw new Error('Не удалось создать Vehicle');
  }

  async update(id: number, dto: UpdateVehicleDto): Promise<Vehicle | null> {
    const values = definedValues({
      brand: dto.brand,
      model: dto.model,
      location: dto.location,
      updatedAt: new Date(),
    });
    const result = await db.update(vehicles).set(values).where(eq(vehicles.id, id)).returning();
    return (result[0] as Vehicle | undefined) ?? null;
  }
}
