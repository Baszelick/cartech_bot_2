import { UpdateUserDto } from './update-user.dto.js';

export interface UpdateUserInputDto extends UpdateUserDto {
  userId: number;
}

