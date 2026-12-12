import { User } from '../models/user';
import { UpdateUserDto } from '../models/update-user.dto';
import { InjectionToken } from '@angular/core';

export interface UsersApi {
  getProfile(): Promise<User>;
  getUsers(): Promise<User[]>;
  getPendingUsers(): Promise<User[]>;
  updateUser(userId: number, dto: UpdateUserDto): Promise<User>;
}

export const USERS_API = new InjectionToken<UsersApi>('USERS_API');
