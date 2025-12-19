import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateNestedOneWithoutParticipatedPartiesInputSchema } from './UserCreateNestedOneWithoutParticipatedPartiesInputSchema';

export const PartyParticipantCreateWithoutPartyInputSchema: z.ZodType<Prisma.PartyParticipantCreateWithoutPartyInput> = z.strictObject({
  isHost: z.boolean().optional(),
  score: z.number().int().optional(),
  joinedAt: z.coerce.date().optional(),
  user: z.lazy(() => UserCreateNestedOneWithoutParticipatedPartiesInputSchema),
});

export default PartyParticipantCreateWithoutPartyInputSchema;
