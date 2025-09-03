import { FastifyReply, FastifyRequest } from 'fastify';

import z from 'zod';
import { makeCreateUser } from '../../app/factories/make-create-user';

export async function createUserController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const schema = z.object({
    name: z.string(),
    email: z.string().email(),
    password: z
      .string()
      .min(6, { message: 'Password must be at least 6 characters long' }),
  });

  const { name, email, password } = schema.parse(request.body);

  const createUserService = makeCreateUser();

  const user = await createUserService.execute({
    name,
    email,
    password,
  });

  return reply.status(201).send({ user });
}
