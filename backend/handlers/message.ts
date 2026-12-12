import { UserRepository } from '../lib/repositories/user.repository.js';
import { UserService } from '../lib/services/user.service.js';
import { CreateUserDto } from '../lib/domain/users/create-user.dto.js';
// @ts-ignore
import { api } from 'sdk'

interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
}

interface TelegramMessage {
  chat: {
    id: number;
    type: 'private' | 'group' | 'supergroup' | 'channel';
  };
  from?: TelegramUser;
  text?: string;
}

const userRepository = new UserRepository();
const userService = new UserService(userRepository);

export default async function (message: TelegramMessage) {
  if (message.chat.type !== 'private') return;
  if (message.text === '/start' && message.from) {
    const guest: CreateUserDto = {
      telegramId: message.from.id,
      firstName: message.from.first_name,
      lastName: message.from.last_name,
      username: message.from.username,
    }
    const user = await userService.register(guest);
    await api.sendMessage({
      chat_id: message.chat.id,
      text: user.isActive
        ? `Добро пожаловать, ${user.firstName}!`
        : `Добро пожаловать, ${user.firstName}. Ожидайте подтверждения администратора.`,
    });
  }
}
