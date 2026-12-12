import { UserRepository } from '../lib/repositories/user.repository.js';
import { UserService } from '../lib/services/user.service.js';
import { EndpointContext } from '../types/endpoint-context.js';
import { User } from '../lib/domain/users/user.js';
import { handleEndpointError } from '../lib/errors/handle-endpoint-error.js';

const userRepository = new UserRepository();
const userService = new UserService(userRepository);

export default async function (input: unknown, ctx: EndpointContext): Promise<User[]> {
  try {
    return await userService.getPendingUsers(ctx.initData.user.id)
  }
  catch (error) {
    handleEndpointError(error);
  }
};
