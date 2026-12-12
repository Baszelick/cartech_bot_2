import { UserRole } from '../../features/users/models/user-role';
import { IconName } from '../../shared/icon/icon.types';

export interface NavItem {
  label: string;
  icon: IconName;
  route: string;
  roles: UserRole[];
}
