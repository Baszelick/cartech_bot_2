import { computed, inject, Injectable, signal } from '@angular/core';
import { USERS_API } from '../../features/users/services/users-api';
import { User } from '../../features/users/models/user';
import { UserRole } from '../../features/users/models/user-role';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly #usersApi = inject(USERS_API);

  readonly #user = signal<User | null>(null);
  readonly #loading = signal(false);
  readonly #error = signal<string | null>(null);

  readonly user = this.#user.asReadonly();
  readonly loading = this.#loading.asReadonly();
  readonly error = this.#error.asReadonly();
  readonly isAuthenticated = computed<boolean>(() => this.user() !== null);
  readonly isActive = computed<boolean>(() => !!this.user()?.isActive);
  readonly isAdmin = computed<boolean>(
    () => this.isActive() && this.user()?.role === UserRole.ADMIN,
  );

  async loadProfile(): Promise<void> {
    if (this.#loading()) return;
    this.#loading.set(true);
    this.#error.set(null)
    try {
      const user = await this.#usersApi.getProfile()
      this.#user.set(user)
    }
    catch (error) {
      this.#user.set(null)
      this.#error.set(error instanceof Error ? error.message : 'Не удалось загрузить профиль');
    }
    finally {
      this.#loading.set(false);
    }
  }
}
