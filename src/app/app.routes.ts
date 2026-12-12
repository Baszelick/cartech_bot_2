import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { activeGuard } from './core/guards/active.guard';
import { authGuard } from './core/guards/auth.guard';
import { homeRedirectGuard } from './core/guards/home-redirect.guard';
import { Home } from './features/home/pages/home/home';
import { DeliverySchedule } from './features/deliveries/pages/delivery-schedule/delivery-schedule';
import { TransportSchedule } from './features/transports/pages/transport-schedule/transport-schedule';
import { UserRole } from './features/users/models/user-role';
import { roleGuard } from './core/guards/role.guard';
import { AccessoriesQueue } from './features/accessories/pages/accessories-queue/accessories-queue';
import { ServiceQueue } from './features/service/pages/service-queue/service-queue';
import { CreateDelivery } from './features/deliveries/pages/create-delivery/create-delivery';
import { Menu } from './features/menu/pages/menu/menu';
import { UsersManagement } from './features/users/pages/users-management/users-management';
import { Unauthorized } from './core/auth/pages/unauthorized/unauthorized';
import { Pending } from './core/auth/pages/pending/pending';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard, activeGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        canActivate: [homeRedirectGuard],
        component: Home,
      },
      {
        path: 'deliveries',
        component: DeliverySchedule,
      },
      {
        path: 'transports',
        component: TransportSchedule,
        canActivate: [
          roleGuard([UserRole.ADMIN, UserRole.SALES_MANAGER, UserRole.TECHNICIAN, UserRole.DRIVER]),
        ],
      },
      {
        path: 'accessories',
        component: AccessoriesQueue,
        canActivate: [roleGuard([UserRole.ADMIN, UserRole.ACCESSORIES_MANAGER])],
      },
      {
        path: 'service',
        component: ServiceQueue,
        canActivate: [roleGuard([UserRole.ADMIN, UserRole.SERVICE])],
      },
      {
        path: 'create',
        component: CreateDelivery,
        canActivate: [roleGuard([UserRole.ADMIN, UserRole.SALES_MANAGER])],
      },
      {
        path: 'menu',
        component: Menu,
        canActivate: [roleGuard([UserRole.ADMIN])],
      },
      {
        path: 'admin/users',
        component: UsersManagement,
        canActivate: [roleGuard([UserRole.ADMIN])],
      },
    ],
  },
  {
    path: 'unauthorized',
    component: Unauthorized,
  },
  {
    path: 'pending',
    component: Pending,
    canActivate: [authGuard],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
