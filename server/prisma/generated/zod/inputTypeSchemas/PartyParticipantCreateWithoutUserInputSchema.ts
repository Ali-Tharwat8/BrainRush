import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyCreateNestedOneWithoutParticipantsInputSchema } from './PartyCreateNestedOneWithoutParticipantsInputSchema';

export const PartyParticipantCreateWithoutUserInputSchema: z.ZodType<Prisma.PartyParticipantCreateWithoutUserInput> = z.strictObject({
  isHost: z.boolean().optional(),
  score: z.number().int().optional(),
  joinedAt: z.coerce.date().optional(),
  party: z.lazy(() => PartyCreateNestedOneWithoutParticipantsInputSchema),
});

export default PartyParticipantCreateWithoutUserInputSchema;
