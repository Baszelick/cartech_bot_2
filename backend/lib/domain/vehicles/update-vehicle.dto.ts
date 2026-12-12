import { VehicleLocation } from './vehicle-location.js';

export interface UpdateVehicleDto {
  brand?: string;
  model?: string;
  location?: VehicleLocation;
}
