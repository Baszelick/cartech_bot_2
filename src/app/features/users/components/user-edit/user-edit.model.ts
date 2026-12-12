import { UserRole } from '../../models/user-role';

export interface UserEditModel {
  role: UserRole | '';
  isActive: boolean;
}
