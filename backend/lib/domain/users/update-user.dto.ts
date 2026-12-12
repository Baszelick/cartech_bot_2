import { UserRole } from './user-role.js';

export interface UpdateUserDto {
  isActive?: boolean;
  role?: UserRole | null;
}
