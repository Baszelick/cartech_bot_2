import { UserRole } from './user-role';

export const USER_ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.ADMIN]: 'Администратор',
  [UserRole.SALES_MANAGER]: 'Менеджер ОП',
  [UserRole.ACCESSORIES_MANAGER]: 'Менеджер ДО',
  [UserRole.TECHNICIAN]: 'Техник',
  [UserRole.SERVICE]: 'Сервис',
  [UserRole.DRIVER]: 'Эвакуатор',
};
