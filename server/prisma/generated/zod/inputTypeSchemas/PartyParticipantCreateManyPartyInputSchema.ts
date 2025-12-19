import type { Prisma } from '@prisma/client';

import { z } from 'zod';

export const PartyParticipantCreateManyPartyInputSchema: z.ZodType<Prisma.PartyParticipantCreateManyPartyInput> = z.strictObject({
  userId: z.string(),
  isHost: z.boolean().optional(),
  score: z.number().int().optional(),
  joinedAt: z.coerce.date().optional(),
});

export default PartyParticipantCreateManyPartyInputSchema;
