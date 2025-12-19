import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PartyParticipantIncludeSchema } from '../inputTypeSchemas/PartyParticipantIncludeSchema'
import { PartyParticipantWhereUniqueInputSchema } from '../inputTypeSchemas/PartyParticipantWhereUniqueInputSchema'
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

export const PartyParticipantFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.PartyParticipantFindUniqueOrThrowArgs> = z.object({
  select: PartyParticipantSelectSchema.optional(),
  include: z.lazy(() => PartyParticipantIncludeSchema).optional(),
  where: PartyParticipantWhereUniqueInputSchema, 
}).strict();

export default PartyParticipantFindUniqueOrThrowArgsSchema;
