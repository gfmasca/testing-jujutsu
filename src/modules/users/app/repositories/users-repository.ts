import { CreateUserDTO } from '../../domain/dtos/create-user-dto';
import { User } from '../../domain/entities/user';

export interface UsersRepository {
  create(data: CreateUserDTO): Promise<User>;
}
