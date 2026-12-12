import { UserRepository } from '../repositories/user.repository.js';
import { CreateUserDto } from '../domain/users/create-user.dto.js';
import { User } from '../domain/users/user.js';
import { appConfig } from '../config/app.config.js';
import { UserRole } from '../domain/users/user-role.js';
import { UpdateUserDto } from '../domain/users/update-user.dto.js';
import { AppError } from '../errors/app.error.js';

export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  private async requireAdmin(telegramId: number): Promise<User> {
    const user = await this.userRepository.findByTelegramId(telegramId);
    if (!user) throw new AppError('Пользователь не найден', 'USER_NOT_FOUND');
    if (!user.isActive) throw new AppError('Пользователь не активен', 'USER_INACTIVE');
    if (user.role !== UserRole.ADMIN) throw new AppError('Пользователь не администратор', 'ACCESS_DENIED');
    return user;
  }

  async register(dto: CreateUserDto): Promise<User> {
    const user = await this.userRepository.findByTelegramId(dto.telegramId);

    if (user) return user;

    if (dto.telegramId === appConfig.adminTelegramId) {
      return await this.userRepository.create(dto, UserRole.ADMIN, true);
    }

    return await this.userRepository.create(dto);
  }

  async getUsers(telegramId: number): Promise<User[]> {
    await this.requireAdmin(telegramId);
    return await this.userRepository.findAll();
  }

  async getPendingUsers(telegramId: number): Promise<User[]> {
    await this.requireAdmin(telegramId);
    const res = await this.userRepository.findAll();
    return res.filter((u) => !u.isActive);
  }

  async update(dto: UpdateUserDto, telegramId: number, userId: number): Promise<User> {
    await this.requireAdmin(telegramId);
    const user = await this.userRepository.findById(userId);
    if (!user) throw new AppError('Пользователь не найден', 'USER_NOT_FOUND');
    const role = dto.role !== undefined ? dto.role : user.role;
    const isActive = dto.isActive ?? user.isActive;
    if (isActive && role === null) {
      throw new AppError('Нельзя активировать пользователя без роли', 'ROLE_REQUIRED');
    }
    if (user.telegramId === appConfig.adminTelegramId)
      throw new AppError('атата ему нельзя менять роль', 'PROTECTED_ADMIN');
    return await this.userRepository.update(userId, dto);
  }

  async getProfile(telegramId: number): Promise<User> {
    const profile = await this.userRepository.findByTelegramId(telegramId);
    if (!profile) throw new AppError('Пользователь не найден', 'USER_NOT_FOUND');
    return profile;
  }
}
