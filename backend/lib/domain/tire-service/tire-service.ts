import { TireServiceStatus } from './tire-service-status.js';

export interface TireService {
  id: number;
  vehicleId: number;
  status: TireServiceStatus;
  updatedBy: number;
  createdAt: Date;
  updatedAt: Date;
}
