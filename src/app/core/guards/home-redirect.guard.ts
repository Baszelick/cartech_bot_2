import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { UserRole } from '../../features/users/models/user-role';

export const homeRedirectGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const role = auth.user()?.role;

  return role === UserRole.DRIVER
    ? router.createUrlTree(['/transports'])
    : router.createUrlTree(['/deliveries']);
};
