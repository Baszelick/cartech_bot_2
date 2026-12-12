import { UserRepository } from '../lib/repositories/user.repository.js';
import { UserService } from '../lib/services/user.service.js';
import { handleEndpointError } from '../lib/errors/handle-endpoint-error.js';
const userRepository = new UserRepository();
const userService = new UserService(userRepository);
export default async function (input, ctx) {
    try {
        return await userService.getPendingUsers(ctx.initData.user.id);
    }
    catch (error) {
        handleEndpointError(error);
    }
}
;
