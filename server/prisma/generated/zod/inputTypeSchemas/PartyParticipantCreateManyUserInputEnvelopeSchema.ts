import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyParticipantCreateManyUserInputSchema } from './PartyParticipantCreateManyUserInputSchema';

export const PartyParticipantCreateManyUserInputEnvelopeSchema: z.ZodType<Prisma.PartyParticipantCreateManyUserInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => PartyParticipantCreateManyUserInputSchema), z.lazy(() => PartyParticipantCreateManyUserInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default PartyParticipantCreateManyUserInputEnvelopeSchema;
