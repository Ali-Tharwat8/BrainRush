import type { Prisma } from '@prisma/client';

import { z } from 'zod';

export const PartyParticipantCreateManyInputSchema: z.ZodType<Prisma.PartyParticipantCreateManyInput> = z.strictObject({
  userId: z.string(),
  partyRoomCode: z.string(),
  isHost: z.boolean().optional(),
  score: z.number().int().optional(),
  joinedAt: z.coerce.date().optional(),
});

export default PartyParticipantCreateManyInputSchema;
