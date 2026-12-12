import { PsoStatus } from './pso-status.js';

export interface Pso {
  id: number;
  vehicleId: number;
  status: PsoStatus;
  updatedBy: number;
  createdAt: Date;
  updatedAt: Date;
}
