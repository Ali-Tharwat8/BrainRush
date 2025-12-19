import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PartyParticipantWhereInputSchema } from '../inputTypeSchemas/PartyParticipantWhereInputSchema'
import { PartyParticipantOrderByWithRelationInputSchema } from '../inputTypeSchemas/PartyParticipantOrderByWithRelationInputSchema'
import { PartyParticipantWhereUniqueInputSchema } from '../inputTypeSchemas/PartyParticipantWhereUniqueInputSchema'

export const PartyParticipantAggregateArgsSchema: z.ZodType<Prisma.PartyParticipantAggregateArgs> = z.object({
  where: PartyParticipantWhereInputSchema.optional(), 
  orderBy: z.union([ PartyParticipantOrderByWithRelationInputSchema.array(), PartyParticipantOrderByWithRelationInputSchema ]).optional(),
  cursor: PartyParticipantWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export default PartyParticipantAggregateArgsSchema;
