import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PartyWhereInputSchema } from '../inputTypeSchemas/PartyWhereInputSchema'
import { PartyOrderByWithAggregationInputSchema } from '../inputTypeSchemas/PartyOrderByWithAggregationInputSchema'
import { PartyScalarFieldEnumSchema } from '../inputTypeSchemas/PartyScalarFieldEnumSchema'
import { PartyScalarWhereWithAggregatesInputSchema } from '../inputTypeSchemas/PartyScalarWhereWithAggregatesInputSchema'

export const PartyGroupByArgsSchema: z.ZodType<Prisma.PartyGroupByArgs> = z.object({
  where: PartyWhereInputSchema.optional(), 
  orderBy: z.union([ PartyOrderByWithAggregationInputSchema.array(), PartyOrderByWithAggregationInputSchema ]).optional(),
  by: PartyScalarFieldEnumSchema.array(), 
  having: PartyScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export default PartyGroupByArgsSchema;
