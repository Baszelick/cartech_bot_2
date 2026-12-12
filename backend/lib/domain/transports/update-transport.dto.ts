import { TransportStatus } from './transport-status.js';

export interface UpdateTransportDto {
  vehicleId?: number;
  deliveryId?: number | null;
  status?: TransportStatus;
  createdBy?: number;
  deliveredAt?: Date | null;
}
