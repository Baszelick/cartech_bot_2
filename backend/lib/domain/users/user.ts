import { UserRole } from './user-role.js';

export interface User {
  id: number;
  telegramId: number;
  firstName: string;
  lastName: string | null;
  username: string | null;
  role: UserRole | null;
  isActive: boolean;
  createdAt: Date;
}
