import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyParticipantWhereUniqueInputSchema } from './PartyParticipantWhereUniqueInputSchema';
import { PartyParticipantCreateWithoutPartyInputSchema } from './PartyParticipantCreateWithoutPartyInputSchema';
import { PartyParticipantUncheckedCreateWithoutPartyInputSchema } from './PartyParticipantUncheckedCreateWithoutPartyInputSchema';

export const PartyParticipantCreateOrConnectWithoutPartyInputSchema: z.ZodType<Prisma.PartyParticipantCreateOrConnectWithoutPartyInput> = z.strictObject({
  where: z.lazy(() => PartyParticipantWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => PartyParticipantCreateWithoutPartyInputSchema), z.lazy(() => PartyParticipantUncheckedCreateWithoutPartyInputSchema) ]),
});

export default PartyParticipantCreateOrConnectWithoutPartyInputSchema;
