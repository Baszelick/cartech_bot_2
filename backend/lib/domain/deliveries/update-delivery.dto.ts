import { DeliveryStatus } from './delivery-status.js';

export interface UpdateDeliveryDto {
  scheduledAt?: Date;
  status?: DeliveryStatus;
  requiresAccessories?: boolean;
  requiresTireService?: boolean;
  comment?: string | null;
  createdBy?: number;
}
