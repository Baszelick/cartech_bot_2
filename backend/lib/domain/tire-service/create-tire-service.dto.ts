import { TireServiceStatus } from './tire-service-status.js';

export interface CreateTireServiceDto {
  vehicleId: number;
  status?: TireServiceStatus;
  updatedBy: number;
}
