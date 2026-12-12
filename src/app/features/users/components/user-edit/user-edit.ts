import { AfterViewInit, ElementRef, viewChild, Component, inject, input, OnInit, output, signal } from '@angular/core';
import { User } from '../../models/user';
import { UserEditModel } from './user-edit.model';
import { form, FormField, required, submit } from '@angular/forms/signals';
import { UserRole } from '../../models/user-role';
import { USER_ROLE_LABELS } from '../../models/user-role-labels';
import { USERS_API } from '../../services/users-api';
import { UpdateUserDto } from '../../models/update-user.dto';

@Component({
  imports: [FormField],
  selector: 'app-user-edit',
  styleUrl: './user-edit.scss',
  templateUrl: './user-edit.html',
})
export class UserEdit implements OnInit, AfterViewInit {
  readonly #usersApi = inject(USERS_API);

  readonly saved = output<User>();
  readonly saveError = signal<string | null>(null);

  readonly user = input.required<User>();
  readonly closed = output<void>();

  readonly roles = Object.values(UserRole);
  protected readonly USER_ROLE_LABELS = USER_ROLE_LABELS;

  readonly formModel = signal<UserEditModel>({
    role: '',
    isActive: false,
  });

  readonly userForm = form(this.formModel, (schemaPath) => {
    required(schemaPath.role, {
      when: ({ valueOf }) => valueOf(schemaPath.isActive),
      message: 'Назначьте роль для активации пользователя',
    });
  });

  ngOnInit(): void {
    const user = this.user();

    this.formModel.set({
      role: user.role ?? '',
      isActive: user.isActive,
    });
  }

  readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  ngAfterViewInit(): void {
    this.dialog().nativeElement.showModal();
  }

  close(): void {
    if (!this.userForm().submitting()) this.closed.emit();
  }

  async save(): Promise<void> {
    if (this.userForm().submitting() || this.userForm().invalid()) return;
    this.saveError.set(null);

    await submit(this.userForm, async () => {
      const { role, isActive } = this.formModel();

      const dto: UpdateUserDto = {
        role: role || null,
        isActive,
      };

      try {
        const updatedUser = await this.#usersApi.updateUser(this.user().id, dto);

        this.saved.emit(updatedUser);
      } catch (error) {
        this.saveError.set(
          error instanceof Error ? error.message : 'Не удалось сохранить пользователя',
        );
      }
    });
  }
}
