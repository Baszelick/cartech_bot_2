import { VehicleRepository } from '../repositories/vehicle.repository.js';
import { Vehicle } from '../domain/vehicles/vehicle.js';
import { CreateVehicleDto } from '../domain/vehicles/create-vehicle.dto.js';
import { VehicleLocation } from '../domain/vehicles/vehicle-location.js';
import { AppError } from '../errors/app.error.js';

/** Internal domain service; callers are responsible for authorization. */
export class VehicleService {
  constructor(private readonly vehicleRepository: VehicleRepository) {}

  private normalizeVin(vin: string): string {
    const normalized = typeof vin === 'string' ? vin.trim().toUpperCase() : '';
    if (!/^[A-Z0-9]{6}$/.test(normalized)) {
      throw new AppError('VIN должен содержать 6 латинских букв или цифр', 'INVALID_VIN');
    }
    return normalized;
  }

  private validateLocation(location: VehicleLocation): void {
    if (!Object.values(VehicleLocation).includes(location)) {
      throw new AppError('Недопустимая площадка', 'INVALID_VEHICLE_LOCATION');
    }
  }

  async getById(id: number): Promise<Vehicle> {
    const vehicle = await this.vehicleRepository.findById(id);
    if (!vehicle) throw new AppError('Автомобиль не найден', 'VEHICLE_NOT_FOUND');
    return vehicle;
  }

  async getByVin(vin: string): Promise<Vehicle | null> {
    return await this.vehicleRepository.findByVin(this.normalizeVin(vin));
  }

  async getOrCreate(dto: CreateVehicleDto): Promise<Vehicle> {
    const vin = this.normalizeVin(dto.vin);
    const existing = await this.vehicleRepository.findByVin(vin);
    if (existing) return existing;

    const brand = typeof dto.brand === 'string' ? dto.brand.trim() : '';
    const model = typeof dto.model === 'string' ? dto.model.trim() : '';
    if (!brand) throw new AppError('Укажите марку автомобиля', 'VEHICLE_BRAND_REQUIRED');
    if (!model) throw new AppError('Укажите модель автомобиля', 'VEHICLE_MODEL_REQUIRED');
    this.validateLocation(dto.location);

    return await this.vehicleRepository.create({ vin, brand, model, location: dto.location });
  }

  async updateLocation(id: number, location: VehicleLocation): Promise<Vehicle> {
    const vehicle = await this.getById(id);
    this.validateLocation(location);
    if (vehicle.location === location) return vehicle;

    const updated = await this.vehicleRepository.update(id, { location });
    if (!updated) throw new AppError('Автомобиль не найден', 'VEHICLE_NOT_FOUND');
    return updated;
  }
}
