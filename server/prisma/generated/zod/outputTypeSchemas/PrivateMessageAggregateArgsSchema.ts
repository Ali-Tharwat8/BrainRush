import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PrivateMessageWhereInputSchema } from '../inputTypeSchemas/PrivateMessageWhereInputSchema'
import { PrivateMessageOrderByWithRelationInputSchema } from '../inputTypeSchemas/PrivateMessageOrderByWithRelationInputSchema'
import { PrivateMessageWhereUniqueInputSchema } from '../inputTypeSchemas/PrivateMessageWhereUniqueInputSchema'

export const PrivateMessageAggregateArgsSchema: z.ZodType<Prisma.PrivateMessageAggregateArgs> = z.object({
  where: PrivateMessageWhereInputSchema.optional(), 
  orderBy: z.union([ PrivateMessageOrderByWithRelationInputSchema.array(), PrivateMessageOrderByWithRelationInputSchema ]).optional(),
  cursor: PrivateMessageWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export default PrivateMessageAggregateArgsSchema;
