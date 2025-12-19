import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PrivateMessageWhereInputSchema } from '../inputTypeSchemas/PrivateMessageWhereInputSchema'

export const PrivateMessageDeleteManyArgsSchema: z.ZodType<Prisma.PrivateMessageDeleteManyArgs> = z.object({
  where: PrivateMessageWhereInputSchema.optional(), 
}).strict();

export default PrivateMessageDeleteManyArgsSchema;
