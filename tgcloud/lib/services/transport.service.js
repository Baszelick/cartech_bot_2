import { TransportStatus } from '../domain/transports/transport-status.js';
import { DeliveryStatus } from '../domain/deliveries/delivery-status.js';
import { VehicleLocation } from '../domain/vehicles/vehicle-location.js';
import { UserRole } from '../domain/users/user-role.js';
import { AppError } from '../errors/app.error.js';
export class TransportService {
    transportRepository;
    deliveryRepository;
    vehicleService;
    userService;
    constructor(transportRepository, deliveryRepository, vehicleService, userService) {
        this.transportRepository = transportRepository;
        this.deliveryRepository = deliveryRepository;
        this.vehicleService = vehicleService;
        this.userService = userService;
    }
    async authorize(telegramId, roles) {
        const user = await this.userService.getProfile(telegramId);
        if (!user.isActive)
            throw new AppError('Пользователь не активен', 'USER_INACTIVE');
        if (!user.role || !roles.includes(user.role))
            throw new AppError('Доступ запрещён', 'ACCESS_DENIED');
        return user;
    }
    async getById(id) {
        const transport = await this.transportRepository.findById(id);
        if (!transport)
            throw new AppError('Перевозка не найдена', 'TRANSPORT_NOT_FOUND');
        return transport;
    }
    async createPending(dto) {
        try {
            return await this.transportRepository.create(dto);
        }
        catch (error) {
            // The partial unique index arbitrates concurrent insertions.
            const existing = await this.transportRepository.findPendingByVehicleId(dto.vehicleId);
            if (existing)
                return existing;
            throw error;
        }
    }
    async createStandalone(dto, telegramId) {
        const user = await this.authorize(telegramId, [UserRole.SALES_MANAGER, UserRole.ADMIN]);
        const vehicle = await this.vehicleService.getOrCreate(dto);
        if (vehicle.location === VehicleLocation.V27)
            return null;
        const pending = await this.transportRepository.findPendingByVehicleId(vehicle.id);
        if (pending)
            return pending;
        return await this.createPending({ vehicleId: vehicle.id, deliveryId: null,
            isStandalone: true, status: TransportStatus.PENDING, createdBy: user.id });
    }
    async ensureForDelivery(delivery) {
        const current = await this.deliveryRepository.findById(delivery.id);
        if (!current || current.status === DeliveryStatus.CANCELLED) {
            throw new AppError('Выдача не активна', 'DELIVERY_NOT_ACTIVE');
        }
        const vehicle = await this.vehicleService.getById(current.vehicleId);
        let pending = await this.transportRepository.findPendingByVehicleId(vehicle.id);
        if (!pending) {
            if (vehicle.location === VehicleLocation.V27)
                return null;
            pending = await this.createPending({ vehicleId: vehicle.id, deliveryId: current.id,
                isStandalone: false, status: TransportStatus.PENDING, createdBy: current.createdBy });
        }
        if (pending.deliveryId === current.id)
            return pending;
        if (pending.deliveryId !== null) {
            const linked = await this.deliveryRepository.findById(pending.deliveryId);
            if (linked && linked.status !== DeliveryStatus.CANCELLED) {
                throw new AppError('Перевозка связана с другой активной выдачей', 'TRANSPORT_DELIVERY_CONFLICT');
            }
        }
        const updated = await this.transportRepository.updatePending(pending.id, pending.deliveryId, { deliveryId: current.id });
        if (updated)
            return updated;
        const latest = await this.getById(pending.id);
        if (latest.status === TransportStatus.PENDING && latest.deliveryId === current.id)
            return latest;
        throw new AppError('Перевозка изменилась, повторите операцию', 'TRANSPORT_CONFLICT');
    }
    async markDelivered(id, telegramId) {
        await this.authorize(telegramId, [UserRole.DRIVER, UserRole.TECHNICIAN, UserRole.ADMIN]);
        const transport = await this.getById(id);
        if (transport.status === TransportStatus.DELIVERED)
            return transport;
        if (transport.status === TransportStatus.CANCELLED)
            throw new AppError('Перевозка отменена', 'TRANSPORT_CANCELLED');
        throw new AppError('Завершение перевозки временно недоступно: требуется атомарное обновление площадки', 'TRANSPORT_COMPLETION_UNAVAILABLE');
    }
    async cancel(id, telegramId) {
        await this.authorize(telegramId, [UserRole.SALES_MANAGER, UserRole.ADMIN]);
        const transport = await this.getById(id);
        if (!transport.isStandalone || transport.status !== TransportStatus.PENDING) {
            throw new AppError('Можно отменить только ожидающую самостоятельную перевозку', 'TRANSPORT_CANCEL_NOT_ALLOWED');
        }
        if (transport.deliveryId !== null) {
            const delivery = await this.deliveryRepository.findById(transport.deliveryId);
            if (delivery && delivery.status !== DeliveryStatus.CANCELLED) {
                throw new AppError('Перевозка связана с активной выдачей', 'TRANSPORT_DELIVERY_CONFLICT');
            }
        }
        const updated = await this.transportRepository.updatePending(id, transport.deliveryId, { status: TransportStatus.CANCELLED });
        if (!updated)
            throw new AppError('Перевозка изменилась, повторите операцию', 'TRANSPORT_CONFLICT');
        return updated;
    }
    async onDeliveryCancelled(deliveryId) {
        const delivery = await this.deliveryRepository.findById(deliveryId);
        if (!delivery || delivery.status !== DeliveryStatus.CANCELLED)
            throw new AppError('Выдача не отменена', 'DELIVERY_NOT_CANCELLED');
        const transports = await this.transportRepository.findByDeliveryId(deliveryId);
        for (const transport of transports) {
            if (transport.status !== TransportStatus.PENDING)
                continue;
            await this.transportRepository.updatePending(transport.id, deliveryId, transport.isStandalone ? { deliveryId: null } : { status: TransportStatus.CANCELLED });
        }
    }
    async getQueue(telegramId) {
        await this.authorize(telegramId, [UserRole.SALES_MANAGER, UserRole.DRIVER, UserRole.TECHNICIAN, UserRole.ADMIN]);
        const transports = await this.transportRepository.findPending();
        const items = await Promise.all(transports.map(async (transport) => ({
            transport,
            vehicle: await this.vehicleService.getById(transport.vehicleId),
            delivery: transport.deliveryId === null ? null : await this.deliveryRepository.findById(transport.deliveryId),
        })));
        const active = (item) => item.delivery !== null && item.delivery.status !== DeliveryStatus.CANCELLED;
        return items.sort((a, b) => {
            const group = Number(active(b)) - Number(active(a));
            if (group)
                return group;
            const timeA = active(a) ? a.delivery.scheduledAt : a.transport.createdAt;
            const timeB = active(b) ? b.delivery.scheduledAt : b.transport.createdAt;
            return timeA.getTime() - timeB.getTime() || a.transport.id - b.transport.id;
        });
    }
}
