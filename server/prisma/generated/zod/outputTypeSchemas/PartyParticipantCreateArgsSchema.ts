import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PartyParticipantIncludeSchema } from '../inputTypeSchemas/PartyParticipantIncludeSchema'
import { PartyParticipantCreateInputSchema } from '../inputTypeSchemas/PartyParticipantCreateInputSchema'
import { PartyParticipantUncheckedCreateInputSchema } from '../inputTypeSchemas/PartyParticipantUncheckedCreateInputSchema'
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

export const PartyParticipantCreateArgsSchema: z.ZodType<Prisma.PartyParticipantCreateArgs> = z.object({
  select: PartyParticipantSelectSchema.optional(),
  include: z.lazy(() => PartyParticipantIncludeSchema).optional(),
  data: z.union([ PartyParticipantCreateInputSchema, PartyParticipantUncheckedCreateInputSchema ]),
}).strict();

export default PartyParticipantCreateArgsSchema;
