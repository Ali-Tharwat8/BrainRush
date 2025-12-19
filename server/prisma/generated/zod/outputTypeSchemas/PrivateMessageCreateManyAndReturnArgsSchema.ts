import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PrivateMessageCreateManyInputSchema } from '../inputTypeSchemas/PrivateMessageCreateManyInputSchema'

export const PrivateMessageCreateManyAndReturnArgsSchema: z.ZodType<Prisma.PrivateMessageCreateManyAndReturnArgs> = z.object({
  data: z.union([ PrivateMessageCreateManyInputSchema, PrivateMessageCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export default PrivateMessageCreateManyAndReturnArgsSchema;
