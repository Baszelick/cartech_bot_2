import { TireServiceStatus } from './tire-service-status.js';

export interface UpdateTireServiceDto {
  vehicleId?: number;
  status?: TireServiceStatus;
  updatedBy?: number;
}
