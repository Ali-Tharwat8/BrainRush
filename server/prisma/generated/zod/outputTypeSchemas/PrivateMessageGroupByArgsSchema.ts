import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PrivateMessageWhereInputSchema } from '../inputTypeSchemas/PrivateMessageWhereInputSchema'
import { PrivateMessageOrderByWithAggregationInputSchema } from '../inputTypeSchemas/PrivateMessageOrderByWithAggregationInputSchema'
import { PrivateMessageScalarFieldEnumSchema } from '../inputTypeSchemas/PrivateMessageScalarFieldEnumSchema'
import { PrivateMessageScalarWhereWithAggregatesInputSchema } from '../inputTypeSchemas/PrivateMessageScalarWhereWithAggregatesInputSchema'

export const PrivateMessageGroupByArgsSchema: z.ZodType<Prisma.PrivateMessageGroupByArgs> = z.object({
  where: PrivateMessageWhereInputSchema.optional(), 
  orderBy: z.union([ PrivateMessageOrderByWithAggregationInputSchema.array(), PrivateMessageOrderByWithAggregationInputSchema ]).optional(),
  by: PrivateMessageScalarFieldEnumSchema.array(), 
  having: PrivateMessageScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export default PrivateMessageGroupByArgsSchema;
