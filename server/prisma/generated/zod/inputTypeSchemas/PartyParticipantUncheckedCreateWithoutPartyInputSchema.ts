import type { Prisma } from '@prisma/client';

import { z } from 'zod';

export const PartyParticipantUncheckedCreateWithoutPartyInputSchema: z.ZodType<Prisma.PartyParticipantUncheckedCreateWithoutPartyInput> = z.strictObject({
  userId: z.string(),
  isHost: z.boolean().optional(),
  score: z.number().int().optional(),
  joinedAt: z.coerce.date().optional(),
});

export default PartyParticipantUncheckedCreateWithoutPartyInputSchema;
