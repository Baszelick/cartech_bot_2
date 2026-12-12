import { UserRepository } from '../lib/repositories/user.repository.js';
import { UserService } from '../lib/services/user.service.js';
// @ts-ignore
import { api } from 'sdk';
const userRepository = new UserRepository();
const userService = new UserService(userRepository);
export default async function (message) {
    if (message.chat.type !== 'private')
        return;
    if (message.text === '/start' && message.from) {
        const guest = {
            telegramId: message.from.id,
            firstName: message.from.first_name,
            lastName: message.from.last_name,
            username: message.from.username,
        };
        const user = await userService.register(guest);
        await api.sendMessage({
            chat_id: message.chat.id,
            text: user.isActive
                ? `Добро пожаловать, ${user.firstName}!`
                : `Добро пожаловать, ${user.firstName}. Ожидайте подтверждения администратора.`,
        });
    }
}
