import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyParticipantWhereUniqueInputSchema } from './PartyParticipantWhereUniqueInputSchema';
import { PartyParticipantUpdateWithoutPartyInputSchema } from './PartyParticipantUpdateWithoutPartyInputSchema';
import { PartyParticipantUncheckedUpdateWithoutPartyInputSchema } from './PartyParticipantUncheckedUpdateWithoutPartyInputSchema';

export const PartyParticipantUpdateWithWhereUniqueWithoutPartyInputSchema: z.ZodType<Prisma.PartyParticipantUpdateWithWhereUniqueWithoutPartyInput> = z.strictObject({
  where: z.lazy(() => PartyParticipantWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => PartyParticipantUpdateWithoutPartyInputSchema), z.lazy(() => PartyParticipantUncheckedUpdateWithoutPartyInputSchema) ]),
});

export default PartyParticipantUpdateWithWhereUniqueWithoutPartyInputSchema;
