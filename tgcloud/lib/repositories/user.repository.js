// @ts-ignore
import { db } from 'sdk';
// @ts-ignore
import { eq } from 'sdk/db';
import { users } from '../../schema.js';
export class UserRepository {
    async findByTelegramId(telegramId) {
        const result = await db.select().from(users).where(eq(users.telegramId, telegramId)).get();
        return result;
    }
    async findById(id) {
        const res = await db.select().from(users).where(eq(users.id, id)).get();
        return res;
    }
    async findAll() {
        const result = await db.select().from(users).all();
        return result;
    }
    async create(user, role = null, isActive = false) {
        const res = await db
            .insert(users)
            .values({ ...user, role, isActive })
            .onConflictDoNothing({ target: users.telegramId })
            .returning();
        if (res.length) {
            return res[0];
        }
        const existingUser = await this.findByTelegramId(user.telegramId);
        if (existingUser) {
            return existingUser;
        }
        throw new Error('Не удалось создать пользователя');
    }
    async update(id, dto) {
        const res = await db
            .update(users)
            .set({ ...dto })
            .where(eq(users.id, id))
            .returning();
        if (!res.length) {
            throw new Error('Пользователь не найден');
        }
        return res[0];
    }
}
