import { UpdateUserInputDto } from '../domain/users/update-user-input.dto.js';
import { UserRole } from '../domain/users/user-role.js';
import { AppError } from '../errors/app.error.js';

export function validateUpdateUser(input: unknown): UpdateUserInputDto {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    throw new AppError('Некорректные входные данные', 'INVALID_DATA');
  }

  const data = input as Record<string, unknown>;

  const { userId, role, isActive } = data;

  if (typeof userId !== 'number' || !Number.isSafeInteger(userId) || userId <= 0) {
    throw new AppError('Некорректный ID пользователя', 'INVALID_USER_ID');
  }

  if (isActive !== undefined && typeof isActive !== 'boolean') {
    throw new AppError('Некорректный Флаг пользователя', 'INVALID_IS_ACTIVE');
  }

  if (role !== undefined && role !== null && !Object.values(UserRole).includes(role as UserRole)) {
    throw new AppError('Некорректная роль пользователя', 'INVALID_ROLE');
  }

  if (isActive === undefined && role === undefined) {
    throw new AppError('Изменений не произошло', 'EMPTY_UPDATE');
  }
  return {userId, role: role as UserRole | undefined | null, isActive};

}
