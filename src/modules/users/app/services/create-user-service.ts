import { CreateUserDTO } from '../../domain/dtos/create-user-dto';
import { UsersRepository } from '../repositories/users-repository';

export class CreateUserService {
  constructor(private readonly userRepository: UsersRepository) {}

  async execute({ name, email, password }: CreateUserDTO) {
    const user = await this.userRepository.create({ name, email, password });

    return user;
  }
}
