import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PrivateMessageSelectSchema } from '../inputTypeSchemas/PrivateMessageSelectSchema';
import { PrivateMessageIncludeSchema } from '../inputTypeSchemas/PrivateMessageIncludeSchema';

export const PrivateMessageArgsSchema: z.ZodType<Prisma.PrivateMessageDefaultArgs> = z.object({
  select: z.lazy(() => PrivateMessageSelectSchema).optional(),
  include: z.lazy(() => PrivateMessageIncludeSchema).optional(),
}).strict();

export default PrivateMessageArgsSchema;
