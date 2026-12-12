import { PsoStatus } from './pso-status.js';

export interface CreatePsoDto {
  vehicleId: number;
  status?: PsoStatus;
  updatedBy: number;
}
