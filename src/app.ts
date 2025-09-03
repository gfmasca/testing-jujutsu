import env from '@/env';
import fastify from 'fastify';
import { ZodError } from 'zod';
import { usersRoutes } from './modules/users/presentation/routes';

export const app = fastify();

app.get('/health', () => {
  return { status: 'ok' };
});

app.register(usersRoutes, { prefix: 'users' });

app.setErrorHandler((error, _, reply) => {
  if (error instanceof ZodError) {
    return reply
      .status(400)
      .send({ message: 'Validation error', issues: error.format() });
  }

  if (env.NODE_ENV !== 'PROD') {
    console.log(error);
  } else {
    // TODO: log to an external tool like Sentry or Datadog
    console.error(error);
  }

  return reply.status(500).send({ message: 'Internal server error' });
});
