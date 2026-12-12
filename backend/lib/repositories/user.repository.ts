// @ts-ignore
import { db } from 'sdk';
// @ts-ignore
import { eq } from 'sdk/db';

import { users } from '../../schema.js';
import { User } from '../domain/users/user.js';
import { CreateUserDto } from '../domain/users/create-user.dto.js';
import { UpdateUserDto } from '../domain/users/update-user.dto.js';
import { UserRole } from '../domain/users/user-role.js';

export class UserRepository {
  async findByTelegramId(telegramId: number): Promise<User | null> {
    const result = await db.select().from(users).where(eq(users.telegramId, telegramId)).get();
    return result as User | null;
  }

  async findById(id: number): Promise<User | null> {
    const res = await db.select().from(users).where(eq(users.id, id)).get();
    return res as User | null;
  }

  async findAll(): Promise<User[]> {
    const result = await db.select().from(users).all();
    return result as User[];
  }

  async create(
    user: CreateUserDto,
    role: UserRole | null = null,
    isActive: boolean = false,
  ): Promise<User> {
    const res = await db
      .insert(users)
      .values({ ...user, role, isActive })
      .onConflictDoNothing({ target: users.telegramId })
      .returning();

    if (res.length) {
      return res[0] as User;
    }

    const existingUser = await this.findByTelegramId(user.telegramId);

    if (existingUser) {
      return existingUser;
    }

    throw new Error('Не удалось создать пользователя');
  }

  async update(id: number, dto: UpdateUserDto): Promise<User> {
    const res = await db
      .update(users)
      .set({ ...dto })
      .where(eq(users.id, id))
      .returning();
    if (!res.length) {
      throw new Error('Пользователь не найден');
    }
    return res[0] as User;
  }
}
