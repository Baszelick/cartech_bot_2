import { Component, computed, inject } from '@angular/core';
import { AuthService } from '../../core/auth/auth.service';
import { USER_ROLE_LABELS } from '../../features/users/models/user-role-labels';
import { ImageLogo } from '../../shared/image-logo/image-logo';

@Component({
  imports: [ImageLogo],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  readonly auth = inject(AuthService)

  readonly roleLabel = computed(() => {
    const role = this.auth.user()?.role

    return role ? USER_ROLE_LABELS[role] : 'Guest';
  })
}
