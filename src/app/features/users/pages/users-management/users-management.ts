import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { USERS_API } from '../../services/users-api';
import { User } from '../../models/user';
import { Icon } from '../../../../shared/icon/icon';
import { USER_ROLE_LABELS } from '../../models/user-role-labels';
import { UserEdit } from '../../components/user-edit/user-edit';

@Component({
  imports: [Icon, UserEdit],
  selector: 'app-users-management',
  styleUrl: './users-management.scss',
  templateUrl: './users-management.html',
})
export class UsersManagement implements OnInit {
  readonly #usersApi = inject(USERS_API);

  readonly users = signal<User[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly activeTab = signal<'all' | 'pending'>('all');
  readonly selectedUser = signal<User | null>(null);

  async loadUsers(): Promise<void> {
    if (this.loading()) return;

    this.loading.set(true);
    this.error.set(null);

    try {
      const users = await this.#usersApi.getUsers();
      this.users.set(users);
    } catch (error) {
      this.users.set([]);
      this.error.set(error instanceof Error ? error.message : 'Не удалось загрузить пользователей');
    } finally {
      this.loading.set(false);
    }
  }

  onSaved(updatedUser: User): void {
    this.users.update(users => users.map(user => user.id === updatedUser.id ? updatedUser : user));
    this.selectedUser.set(null);
  }

  ngOnInit(): void {
    void this.loadUsers();
  }

  readonly pendingUsers = computed(() => this.users().filter((user) => !user.isActive));

  readonly displayedUsers = computed(() =>
    this.activeTab() === 'all' ? this.users() : this.pendingUsers(),
  );
  protected readonly USER_ROLE_LABELS = USER_ROLE_LABELS;
}
