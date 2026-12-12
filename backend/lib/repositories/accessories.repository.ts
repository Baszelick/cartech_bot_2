import { db } from 'sdk';
import { eq } from 'sdk/db';
import { accessories } from '../../schema.js';
import { Accessories } from '../domain/accessories/accessories.js';
import { CreateAccessoriesDto } from '../domain/accessories/create-accessories.dto.js';
import { UpdateAccessoriesDto } from '../domain/accessories/update-accessories.dto.js';
import { definedValues } from './defined-values.js';

export class AccessoriesRepository {
  async findById(id: number): Promise<Accessories | null> {
    const result = await db.select().from(accessories).where(eq(accessories.id, id)).get();
    return (result as Accessories | null) ?? null;
  }

  async findByVehicleId(vehicleId: number): Promise<Accessories | null> {
    const result = await db.select().from(accessories).where(eq(accessories.vehicleId, vehicleId)).get();
    return (result as Accessories | null) ?? null;
  }

  async findAll(): Promise<Accessories[]> {
    const result = await db.select().from(accessories).all();
    return result as Accessories[];
  }

  async create(dto: CreateAccessoriesDto): Promise<Accessories> {
    const values = definedValues({
      vehicleId: dto.vehicleId,
      status: dto.status,
      updatedBy: dto.updatedBy,
    });
    const result = await db.insert(accessories).values(values).returning();
    if (!result.length) throw new Error('Не удалось создать Accessories');
    return result[0] as Accessories;
  }

  async update(id: number, dto: UpdateAccessoriesDto): Promise<Accessories | null> {
    const values = definedValues({
      vehicleId: dto.vehicleId,
      status: dto.status,
      updatedBy: dto.updatedBy,
      updatedAt: new Date(),
    });
    const result = await db.update(accessories).set(values).where(eq(accessories.id, id)).returning();
    return (result[0] as Accessories | undefined) ?? null;
  }
}
