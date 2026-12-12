import { appConfig } from '../config/app.config.js';
import { UserRole } from '../domain/users/user-role.js';
import { AppError } from '../errors/app.error.js';
export class UserService {
    userRepository;
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async requireAdmin(telegramId) {
        const user = await this.userRepository.findByTelegramId(telegramId);
        if (!user)
            throw new AppError('Пользователь не найден', 'USER_NOT_FOUND');
        if (!user.isActive)
            throw new AppError('Пользователь не активен', 'USER_INACTIVE');
        if (user.role !== UserRole.ADMIN)
            throw new AppError('Пользователь не администратор', 'ACCESS_DENIED');
        return user;
    }
    async register(dto) {
        const user = await this.userRepository.findByTelegramId(dto.telegramId);
        if (user)
            return user;
        if (dto.telegramId === appConfig.adminTelegramId) {
            return await this.userRepository.create(dto, UserRole.ADMIN, true);
        }
        return await this.userRepository.create(dto);
    }
    async getUsers(telegramId) {
        await this.requireAdmin(telegramId);
        return await this.userRepository.findAll();
    }
    async getPendingUsers(telegramId) {
        await this.requireAdmin(telegramId);
        const res = await this.userRepository.findAll();
        return res.filter((u) => !u.isActive);
    }
    async update(dto, telegramId, userId) {
        await this.requireAdmin(telegramId);
        const user = await this.userRepository.findById(userId);
        if (!user)
            throw new AppError('Пользователь не найден', 'USER_NOT_FOUND');
        const role = dto.role !== undefined ? dto.role : user.role;
        const isActive = dto.isActive ?? user.isActive;
        if (isActive && role === null) {
            throw new AppError('Нельзя активировать пользователя без роли', 'ROLE_REQUIRED');
        }
        if (user.telegramId === appConfig.adminTelegramId)
            throw new AppError('атата ему нельзя менять роль', 'PROTECTED_ADMIN');
        return await this.userRepository.update(userId, dto);
    }
    async getProfile(telegramId) {
        const profile = await this.userRepository.findByTelegramId(telegramId);
        if (!profile)
            throw new AppError('Пользователь не найден', 'USER_NOT_FOUND');
        return profile;
    }
}
