import { db } from 'sdk';
import { eq } from 'sdk/db';
import { tireService } from '../../schema.js';
import { TireService } from '../domain/tire-service/tire-service.js';
import { CreateTireServiceDto } from '../domain/tire-service/create-tire-service.dto.js';
import { UpdateTireServiceDto } from '../domain/tire-service/update-tire-service.dto.js';
import { definedValues } from './defined-values.js';

export class TireServiceRepository {
  async findById(id: number): Promise<TireService | null> {
    const result = await db.select().from(tireService).where(eq(tireService.id, id)).get();
    return (result as TireService | null) ?? null;
  }

  async findByVehicleId(vehicleId: number): Promise<TireService | null> {
    const result = await db.select().from(tireService).where(eq(tireService.vehicleId, vehicleId)).get();
    return (result as TireService | null) ?? null;
  }

  async findAll(): Promise<TireService[]> {
    const result = await db.select().from(tireService).all();
    return result as TireService[];
  }

  async create(dto: CreateTireServiceDto): Promise<TireService> {
    const values = definedValues({
      vehicleId: dto.vehicleId,
      status: dto.status,
      updatedBy: dto.updatedBy,
    });
    const result = await db.insert(tireService).values(values).returning();
    if (!result.length) throw new Error('Не удалось создать TireService');
    return result[0] as TireService;
  }

  async update(id: number, dto: UpdateTireServiceDto): Promise<TireService | null> {
    const values = definedValues({
      vehicleId: dto.vehicleId,
      status: dto.status,
      updatedBy: dto.updatedBy,
      updatedAt: new Date(),
    });
    const result = await db.update(tireService).set(values).where(eq(tireService.id, id)).returning();
    return (result[0] as TireService | undefined) ?? null;
  }
}
