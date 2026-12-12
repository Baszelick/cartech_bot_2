import { AccessoriesStatus } from './accessories-status.js';

export interface CreateAccessoriesDto {
  vehicleId: number;
  status?: AccessoriesStatus;
  updatedBy: number;
}
