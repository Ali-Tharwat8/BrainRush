import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PartyParticipantWhereInputSchema } from '../inputTypeSchemas/PartyParticipantWhereInputSchema'
import { PartyParticipantOrderByWithAggregationInputSchema } from '../inputTypeSchemas/PartyParticipantOrderByWithAggregationInputSchema'
import { PartyParticipantScalarFieldEnumSchema } from '../inputTypeSchemas/PartyParticipantScalarFieldEnumSchema'
import { PartyParticipantScalarWhereWithAggregatesInputSchema } from '../inputTypeSchemas/PartyParticipantScalarWhereWithAggregatesInputSchema'

export const PartyParticipantGroupByArgsSchema: z.ZodType<Prisma.PartyParticipantGroupByArgs> = z.object({
  where: PartyParticipantWhereInputSchema.optional(), 
  orderBy: z.union([ PartyParticipantOrderByWithAggregationInputSchema.array(), PartyParticipantOrderByWithAggregationInputSchema ]).optional(),
  by: PartyParticipantScalarFieldEnumSchema.array(), 
  having: PartyParticipantScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export default PartyParticipantGroupByArgsSchema;
