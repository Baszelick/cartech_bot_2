import { AccessoriesStatus } from './accessories-status.js';

export interface Accessories {
  id: number;
  vehicleId: number;
  status: AccessoriesStatus;
  updatedBy: number;
  createdAt: Date;
  updatedAt: Date;
}
