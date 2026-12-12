import { UserRole } from '../../features/users/models/user-role';
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../auth/auth.service';

export function roleGuard(roles: UserRole[]): CanActivateFn {
  return () => {
    const auth = inject(AuthService)
    const role = auth.user()?.role
    const router = inject(Router);
    if (role && roles.includes(role)) return true;
    return router.createUrlTree(['/']);
  };
}
