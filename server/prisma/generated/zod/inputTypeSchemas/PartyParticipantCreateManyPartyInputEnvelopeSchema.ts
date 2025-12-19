import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyParticipantCreateManyPartyInputSchema } from './PartyParticipantCreateManyPartyInputSchema';

export const PartyParticipantCreateManyPartyInputEnvelopeSchema: z.ZodType<Prisma.PartyParticipantCreateManyPartyInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => PartyParticipantCreateManyPartyInputSchema), z.lazy(() => PartyParticipantCreateManyPartyInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default PartyParticipantCreateManyPartyInputEnvelopeSchema;
