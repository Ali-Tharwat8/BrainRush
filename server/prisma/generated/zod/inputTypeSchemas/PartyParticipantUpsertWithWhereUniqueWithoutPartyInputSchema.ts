import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyParticipantWhereUniqueInputSchema } from './PartyParticipantWhereUniqueInputSchema';
import { PartyParticipantUpdateWithoutPartyInputSchema } from './PartyParticipantUpdateWithoutPartyInputSchema';
import { PartyParticipantUncheckedUpdateWithoutPartyInputSchema } from './PartyParticipantUncheckedUpdateWithoutPartyInputSchema';
import { PartyParticipantCreateWithoutPartyInputSchema } from './PartyParticipantCreateWithoutPartyInputSchema';
import { PartyParticipantUncheckedCreateWithoutPartyInputSchema } from './PartyParticipantUncheckedCreateWithoutPartyInputSchema';

export const PartyParticipantUpsertWithWhereUniqueWithoutPartyInputSchema: z.ZodType<Prisma.PartyParticipantUpsertWithWhereUniqueWithoutPartyInput> = z.strictObject({
  where: z.lazy(() => PartyParticipantWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => PartyParticipantUpdateWithoutPartyInputSchema), z.lazy(() => PartyParticipantUncheckedUpdateWithoutPartyInputSchema) ]),
  create: z.union([ z.lazy(() => PartyParticipantCreateWithoutPartyInputSchema), z.lazy(() => PartyParticipantUncheckedCreateWithoutPartyInputSchema) ]),
});

export default PartyParticipantUpsertWithWhereUniqueWithoutPartyInputSchema;
