import { VehicleLocation } from './vehicle-location.js';

export interface CreateVehicleDto {
  vin: string;
  brand: string;
  model: string;
  location: VehicleLocation;
}
