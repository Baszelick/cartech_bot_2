export interface CreateUserDto {
  telegramId: number;
  firstName: string;
  lastName?: string | null;
  username?: string | null;
}
