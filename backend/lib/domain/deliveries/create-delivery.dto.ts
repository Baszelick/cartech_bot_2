import { DeliveryStatus } from './delivery-status.js';

export interface CreateDeliveryDto {
  vehicleId: number;
  scheduledAt: Date;
  status?: DeliveryStatus;
  requiresAccessories: boolean;
  requiresTireService: boolean;
  comment?: string | null;
  createdBy: number;
}
