import 'dotenv/config';
import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['DEV', 'PROD']).default('DEV'),
  PORT: z.coerce.number().default(3333),
  DATABASE_URL: z.string(),
});

const env = schema.safeParse(process.env);

if (!env.success) {
  console.error('Invalid environment variables', env.error.format());
  throw new Error('Invalid environment variables');
}

export default env.data;
