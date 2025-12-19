import type { Prisma } from '@prisma/client';

import { z } from 'zod';

export const PartyParticipantCreateManyUserInputSchema: z.ZodType<Prisma.PartyParticipantCreateManyUserInput> = z.strictObject({
  partyRoomCode: z.string(),
  isHost: z.boolean().optional(),
  score: z.number().int().optional(),
  joinedAt: z.coerce.date().optional(),
});

export default PartyParticipantCreateManyUserInputSchema;
