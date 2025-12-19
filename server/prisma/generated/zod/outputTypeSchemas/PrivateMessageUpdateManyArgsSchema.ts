import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PrivateMessageUpdateManyMutationInputSchema } from '../inputTypeSchemas/PrivateMessageUpdateManyMutationInputSchema'
import { PrivateMessageUncheckedUpdateManyInputSchema } from '../inputTypeSchemas/PrivateMessageUncheckedUpdateManyInputSchema'
import { PrivateMessageWhereInputSchema } from '../inputTypeSchemas/PrivateMessageWhereInputSchema'

export const PrivateMessageUpdateManyArgsSchema: z.ZodType<Prisma.PrivateMessageUpdateManyArgs> = z.object({
  data: z.union([ PrivateMessageUpdateManyMutationInputSchema, PrivateMessageUncheckedUpdateManyInputSchema ]),
  where: PrivateMessageWhereInputSchema.optional(), 
}).strict();

export default PrivateMessageUpdateManyArgsSchema;
