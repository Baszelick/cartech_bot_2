import { AccessoriesStatus } from './accessories-status.js';

export interface UpdateAccessoriesDto {
  vehicleId?: number;
  status?: AccessoriesStatus;
  updatedBy?: number;
}
