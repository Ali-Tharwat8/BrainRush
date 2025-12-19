import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateNestedOneWithoutParticipatedPartiesInputSchema } from './UserCreateNestedOneWithoutParticipatedPartiesInputSchema';
import { PartyCreateNestedOneWithoutParticipantsInputSchema } from './PartyCreateNestedOneWithoutParticipantsInputSchema';

export const PartyParticipantCreateInputSchema: z.ZodType<Prisma.PartyParticipantCreateInput> = z.strictObject({
  isHost: z.boolean().optional(),
  score: z.number().int().optional(),
  joinedAt: z.coerce.date().optional(),
  user: z.lazy(() => UserCreateNestedOneWithoutParticipatedPartiesInputSchema),
  party: z.lazy(() => PartyCreateNestedOneWithoutParticipantsInputSchema),
});

export default PartyParticipantCreateInputSchema;
