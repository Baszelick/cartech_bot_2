import { db } from 'sdk';
import { eq, sql } from 'sdk/db';
import { deliveries } from '../../schema.js';
import { Delivery } from '../domain/deliveries/delivery.js';
import { CreateDeliveryDto } from '../domain/deliveries/create-delivery.dto.js';
import { UpdateDeliveryDto } from '../domain/deliveries/update-delivery.dto.js';
import { definedValues } from './defined-values.js';
import { DeliveryStatus } from '../domain/deliveries/delivery-status.js';

export class DeliveryRepository {
  async findById(id: number): Promise<Delivery | null> {
    const result = await db.select().from(deliveries).where(eq(deliveries.id, id)).get();
    return (result as Delivery | null) ?? null;
  }

  async findByVehicleId(vehicleId: number): Promise<Delivery[]> {
    const result = await db.select().from(deliveries).where(eq(deliveries.vehicleId, vehicleId)).all();
    return result as Delivery[];
  }

  async findActiveByVehicleId(vehicleId: number): Promise<Delivery | null> {
    const result = await db.select().from(deliveries).where(sql`${deliveries.vehicleId} = ${vehicleId} AND ${deliveries.status} IN (${DeliveryStatus.SCHEDULED}, ${DeliveryStatus.READY})`).get();
    return (result as Delivery | null) ?? null;
  }

  async findAll(): Promise<Delivery[]> {
    const result = await db.select().from(deliveries).all();
    return result as Delivery[];
  }

  async create(dto: CreateDeliveryDto): Promise<Delivery> {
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
    if (!result.length) throw new Error('Не удалось создать Delivery');
    return result[0] as Delivery;
  }

  async update(id: number, dto: UpdateDeliveryDto): Promise<Delivery | null> {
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
    return (result[0] as Delivery | undefined) ?? null;
  }
}
