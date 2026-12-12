import { TransportStatus } from './transport-status.js';

export interface CreateTransportDto {
  vehicleId: number;
  deliveryId?: number | null;
  isStandalone: boolean;
  status?: TransportStatus;
  createdBy: number;
  deliveredAt?: Date | null;
}
