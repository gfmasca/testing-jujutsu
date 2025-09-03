import { createUserComposer } from '../../infra/services/create-user-composer';
import { CreateUserService } from '../services/create-user-service';

export function makeCreateUser() {
  const userRepository = createUserComposer();
  const createUserService = new CreateUserService(userRepository);

  return createUserService;
}
