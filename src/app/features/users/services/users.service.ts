import { inject, Injectable } from '@angular/core';
import { TelegramService } from '../../../core/telegram/telegram.service';
import { User } from '../models/user';
import { UpdateUserDto } from '../models/update-user.dto';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  readonly #telegram = inject(TelegramService);

  getProfile(): Promise<User> {
    return this.#telegram.call<User>('getProfile');
  }

  getUsers(): Promise<User[]> {
    return this.#telegram.call<User[]>('getUsers');
  }

  getPendingUsers(): Promise<User[]> {
    return this.#telegram.call<User[]>('getPendingUsers');
  }

  updateUser(userId: number, dto: UpdateUserDto): Promise<User> {
    return this.#telegram.call<User>('updateUser', {
      userId,
      ...dto,
    });
  }
}
