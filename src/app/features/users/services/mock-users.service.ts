import { Injectable, signal } from '@angular/core';
import { UsersApi } from './users-api';
import { User } from '../models/user';
import { MOCK_USERS } from '../mocks/users.mock';
import { UpdateUserDto } from '../models/update-user.dto';

@Injectable({ providedIn: 'root' })
export class MockUsersService implements UsersApi {
  readonly #users = signal<User[]>(MOCK_USERS);

  async getProfile(): Promise<User> {
    const user = this.#users().find((u) => u.id === 1);

    if (!user) {
      throw new Error('Пользователь не найден');
    }

    return user;
  }

  async getUsers(): Promise<User[]> {
    return this.#users();
  }

  async getPendingUsers(): Promise<User[]> {
    return this.#users().filter((u) => !u.isActive);
  }

  async updateUser(userId: number, dto: UpdateUserDto): Promise<User> {
    const user = this.#users().find((u) => u.id === userId);

    if (!user) {
      throw new Error('Юзера с таким id нет');
    }

    if (user.id === 1) throw new Error("атата нельзя изменять его")


    const updatedUser: User = {
      ...user,
      role: dto.role !== undefined ? dto.role : user.role,
      isActive: dto.isActive ?? user.isActive,
    };
    if (updatedUser.isActive && updatedUser.role === null) {
      throw new Error('Нельзя активировать пользователя без роли');
    }

    this.#users.update((users) => users.map((u) => (u.id === userId ? updatedUser : u)));

    return updatedUser;
  }
}
