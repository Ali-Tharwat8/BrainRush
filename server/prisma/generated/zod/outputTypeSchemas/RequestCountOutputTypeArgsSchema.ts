import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { RequestCountOutputTypeSelectSchema } from './RequestCountOutputTypeSelectSchema';

export const RequestCountOutputTypeArgsSchema: z.ZodType<Prisma.RequestCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => RequestCountOutputTypeSelectSchema).nullish(),
}).strict();

export default RequestCountOutputTypeSelectSchema;
