import { PsoStatus } from './pso-status.js';

export interface UpdatePsoDto {
  vehicleId?: number;
  status?: PsoStatus;
  updatedBy?: number;
}
