import { UserRole } from '../../features/users/models/user-role';
import { NavItem } from './nav-item';

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Выдачи',
    icon: 'calendar',
    route: '/deliveries',
    roles: Object.values(UserRole),
  },
  {
    label: 'Перевозки',
    icon: 'truck',
    route: '/transports',
    roles: [UserRole.ADMIN, UserRole.SALES_MANAGER, UserRole.TECHNICIAN, UserRole.DRIVER],
  },
  {
    label: 'Очередь ДО',
    icon: 'wrench',
    route: '/accessories',
    roles: [UserRole.ACCESSORIES_MANAGER],
  },
  {
    label: 'ПСО',
    icon: 'clipboard',
    route: '/service',
    roles: [UserRole.SERVICE],
  },
  {
    label: 'Создать',
    icon: 'plus',
    route: '/create',
    roles: [UserRole.ADMIN, UserRole.SALES_MANAGER],
  },
  {
    label: 'Меню',
    icon: 'menu',
    route: '/menu',
    roles: [UserRole.ADMIN],
  },
];
