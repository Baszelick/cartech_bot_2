import { DeliveryStatus } from './delivery-status.js';

export interface Delivery {
  id: number;
  vehicleId: number;
  scheduledAt: Date;
  status: DeliveryStatus;
  requiresAccessories: boolean;
  requiresTireService: boolean;
  comment: string | null;
  createdBy: number;
  createdAt: Date;
  updatedAt: Date;
}
