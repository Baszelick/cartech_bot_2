import { TransportStatus } from './transport-status.js';

export interface Transport {
  id: number;
  vehicleId: number;
  deliveryId: number | null;
  isStandalone: boolean;
  status: TransportStatus;
  createdBy: number;
  createdAt: Date;
  deliveredAt: Date | null;
}
