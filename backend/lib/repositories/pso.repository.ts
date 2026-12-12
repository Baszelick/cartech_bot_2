import { db } from 'sdk';
import { eq } from 'sdk/db';
import { pso } from '../../schema.js';
import { Pso } from '../domain/pso/pso.js';
import { CreatePsoDto } from '../domain/pso/create-pso.dto.js';
import { UpdatePsoDto } from '../domain/pso/update-pso.dto.js';
import { definedValues } from './defined-values.js';

export class PsoRepository {
  async findById(id: number): Promise<Pso | null> {
    const result = await db.select().from(pso).where(eq(pso.id, id)).get();
    return (result as Pso | null) ?? null;
  }

  async findByVehicleId(vehicleId: number): Promise<Pso | null> {
    const result = await db.select().from(pso).where(eq(pso.vehicleId, vehicleId)).get();
    return (result as Pso | null) ?? null;
  }

  async findAll(): Promise<Pso[]> {
    const result = await db.select().from(pso).all();
    return result as Pso[];
  }

  async create(dto: CreatePsoDto): Promise<Pso> {
    const values = definedValues({
      vehicleId: dto.vehicleId,
      status: dto.status,
      updatedBy: dto.updatedBy,
    });
    const result = await db.insert(pso).values(values).returning();
    if (!result.length) throw new Error('Не удалось создать Pso');
    return result[0] as Pso;
  }

  async update(id: number, dto: UpdatePsoDto): Promise<Pso | null> {
    const values = definedValues({
      vehicleId: dto.vehicleId,
      status: dto.status,
      updatedBy: dto.updatedBy,
      updatedAt: new Date(),
    });
    const result = await db.update(pso).set(values).where(eq(pso.id, id)).returning();
    return (result[0] as Pso | undefined) ?? null;
  }
}
