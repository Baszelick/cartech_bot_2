import { table, integer, text, boolean, sql, index, uniqueIndex, check } from 'sdk/db';
export const users = table('users', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    telegramId: integer('telegram_id').notNull().unique(),
    firstName: text('first_name').notNull(),
    lastName: text('last_name'),
    username: text('username'),
    role: text('role'),
    isActive: boolean('is_active').notNull().default(false),
    createdAt: integer('created_at', { mode: 'timestamp' })
        .notNull()
        .default(sql `(unixepoch())`),
});
export const vehicles = table('vehicles', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    vin: text('vin').notNull().unique(),
    brand: text('brand').notNull(),
    model: text('model').notNull(),
    location: text('location').notNull(),
    createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql `(unixepoch())`),
    updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql `(unixepoch())`),
}, (t) => ({
    locationCheck: check('chk_vehicles_location', sql `${t.location} IN ('V27', 'PARGOLOVO')`),
    vinCheck: check('chk_vehicles_vin', sql `length(${t.vin}) = 6 AND ${t.vin} NOT GLOB '*[^A-Z0-9]*'`),
    locationIdx: index('idx_vehicles_location').on(t.location),
}));
export const deliveries = table('deliveries', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    vehicleId: integer('vehicle_id').notNull(),
    scheduledAt: integer('scheduled_at', { mode: 'timestamp' }).notNull(),
    status: text('status').notNull().default('SCHEDULED'),
    requiresAccessories: boolean('requires_accessories').notNull(),
    requiresTireService: boolean('requires_tire_service').notNull(),
    comment: text('comment'),
    createdBy: integer('created_by').notNull(),
    createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql `(unixepoch())`),
    updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql `(unixepoch())`),
}, (t) => ({
    statusCheck: check('chk_deliveries_status', sql `${t.status} IN ('SCHEDULED', 'READY', 'CANCELLED')`),
    activeVehicleIdx: uniqueIndex('uidx_deliveries_active_vehicle').on(t.vehicleId).where(sql `status != 'CANCELLED'`),
    vehicleIdx: index('idx_deliveries_vehicle').on(t.vehicleId),
    scheduleIdx: index('idx_deliveries_status_schedule').on(t.status, t.scheduledAt),
    accessoriesCheck: check('chk_deliveries_accessories', sql `${t.requiresAccessories} IN (0, 1)`),
    tireServiceCheck: check('chk_deliveries_tire_service', sql `${t.requiresTireService} IN (0, 1)`),
}));
export const transports = table('transports', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    vehicleId: integer('vehicle_id').notNull(),
    deliveryId: integer('delivery_id'),
    isStandalone: boolean('is_standalone').notNull(),
    status: text('status').notNull().default('PENDING'),
    createdBy: integer('created_by').notNull(),
    createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql `(unixepoch())`),
    deliveredAt: integer('delivered_at', { mode: 'timestamp' }),
}, (t) => ({
    statusCheck: check('chk_transports_status', sql `${t.status} IN ('PENDING', 'DELIVERED', 'CANCELLED')`),
    pendingVehicleIdx: uniqueIndex('uidx_transports_pending_vehicle').on(t.vehicleId).where(sql `status = 'PENDING'`),
    vehicleIdx: index('idx_transports_vehicle').on(t.vehicleId),
    deliveryIdx: index('idx_transports_delivery').on(t.deliveryId),
    queueIdx: index('idx_transports_status_created').on(t.status, t.createdAt),
    standaloneCheck: check('chk_transports_standalone', sql `${t.isStandalone} IN (0, 1)`),
}));
export const accessories = table('accessories', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    vehicleId: integer('vehicle_id').notNull().unique(),
    status: text('status').notNull().default('QUEUED'),
    updatedBy: integer('updated_by').notNull(),
    createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql `(unixepoch())`),
    updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql `(unixepoch())`),
}, (t) => ({
    statusCheck: check('chk_accessories_status', sql `${t.status} IN ('QUEUED', 'IN_PROGRESS', 'READY')`),
}));
export const pso = table('pso', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    vehicleId: integer('vehicle_id').notNull().unique(),
    status: text('status').notNull().default('PENDING'),
    updatedBy: integer('updated_by').notNull(),
    createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql `(unixepoch())`),
    updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql `(unixepoch())`),
}, (t) => ({
    statusCheck: check('chk_pso_status', sql `${t.status} IN ('PENDING', 'READY')`),
}));
export const tireService = table('tire_service', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    vehicleId: integer('vehicle_id').notNull().unique(),
    status: text('status').notNull().default('PENDING'),
    updatedBy: integer('updated_by').notNull(),
    createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql `(unixepoch())`),
    updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql `(unixepoch())`),
}, (t) => ({
    statusCheck: check('chk_tire_service_status', sql `${t.status} IN ('PENDING', 'READY')`),
}));
