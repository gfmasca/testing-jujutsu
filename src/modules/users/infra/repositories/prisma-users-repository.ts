import prisma from '@/modules/common/lib/prisma-client';
import { UsersRepository } from '../../app/repositories/users-repository';
import { CreateUserDTO } from '../../domain/dtos/create-user-dto';
import { User } from '../../domain/entities/user';

export class PrismaUsersRepository implements UsersRepository {
  async create(data: CreateUserDTO): Promise<User> {
    const user = await prisma.user.create({
      data,
    });

    return user;
  }
}
