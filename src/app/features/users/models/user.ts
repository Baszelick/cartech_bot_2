import { UserRole } from './user-role';

export interface User {
  id: number;
  telegramId: number;
  firstName: string;
  lastName: string | null;
  username: string | null;
  role: UserRole | null;
  isActive: boolean;
  createdAt: string;
}
