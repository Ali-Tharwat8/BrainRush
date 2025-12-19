import type { Prisma } from '@prisma/client';

import { z } from 'zod';

export const PartyParticipantUncheckedCreateInputSchema: z.ZodType<Prisma.PartyParticipantUncheckedCreateInput> = z.strictObject({
  userId: z.string(),
  partyRoomCode: z.string(),
  isHost: z.boolean().optional(),
  score: z.number().int().optional(),
  joinedAt: z.coerce.date().optional(),
});

export default PartyParticipantUncheckedCreateInputSchema;
