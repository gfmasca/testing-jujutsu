import { PrismaUsersRepository } from '../repositories/prisma-users-repository';

export function createUserComposer() {
  const userRepository = new PrismaUsersRepository();

  return userRepository;
}
