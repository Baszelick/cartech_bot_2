import { VehicleLocation } from './vehicle-location.js';

export interface Vehicle {
  id: number;
  vin: string;
  brand: string;
  model: string;
  location: VehicleLocation;
  createdAt: Date;
  updatedAt: Date;
}
