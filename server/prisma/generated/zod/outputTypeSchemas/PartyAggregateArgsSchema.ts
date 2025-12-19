import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PartyWhereInputSchema } from '../inputTypeSchemas/PartyWhereInputSchema'
import { PartyOrderByWithRelationInputSchema } from '../inputTypeSchemas/PartyOrderByWithRelationInputSchema'
import { PartyWhereUniqueInputSchema } from '../inputTypeSchemas/PartyWhereUniqueInputSchema'

export const PartyAggregateArgsSchema: z.ZodType<Prisma.PartyAggregateArgs> = z.object({
  where: PartyWhereInputSchema.optional(), 
  orderBy: z.union([ PartyOrderByWithRelationInputSchema.array(), PartyOrderByWithRelationInputSchema ]).optional(),
  cursor: PartyWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export default PartyAggregateArgsSchema;
