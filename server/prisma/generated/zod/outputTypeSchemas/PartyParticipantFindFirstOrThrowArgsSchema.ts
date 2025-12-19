import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PartyParticipantIncludeSchema } from '../inputTypeSchemas/PartyParticipantIncludeSchema'
import { PartyParticipantWhereInputSchema } from '../inputTypeSchemas/PartyParticipantWhereInputSchema'
import { PartyParticipantOrderByWithRelationInputSchema } from '../inputTypeSchemas/PartyParticipantOrderByWithRelationInputSchema'
import { PartyParticipantWhereUniqueInputSchema } from '../inputTypeSchemas/PartyParticipantWhereUniqueInputSchema'
import { PartyParticipantScalarFieldEnumSchema } from '../inputTypeSchemas/PartyParticipantScalarFieldEnumSchema'
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"
import { PartyArgsSchema } from "../outputTypeSchemas/PartyArgsSchema"
// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const PartyParticipantSelectSchema: z.ZodType<Prisma.PartyParticipantSelect> = z.object({
  userId: z.boolean().optional(),
  partyRoomCode: z.boolean().optional(),
  isHost: z.boolean().optional(),
  score: z.boolean().optional(),
  joinedAt: z.boolean().optional(),
  user: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  party: z.union([z.boolean(),z.lazy(() => PartyArgsSchema)]).optional(),
}).strict()

export const PartyParticipantFindFirstOrThrowArgsSchema: z.ZodType<Prisma.PartyParticipantFindFirstOrThrowArgs> = z.object({
  select: PartyParticipantSelectSchema.optional(),
  include: z.lazy(() => PartyParticipantIncludeSchema).optional(),
  where: PartyParticipantWhereInputSchema.optional(), 
  orderBy: z.union([ PartyParticipantOrderByWithRelationInputSchema.array(), PartyParticipantOrderByWithRelationInputSchema ]).optional(),
  cursor: PartyParticipantWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ PartyParticipantScalarFieldEnumSchema, PartyParticipantScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export default PartyParticipantFindFirstOrThrowArgsSchema;
