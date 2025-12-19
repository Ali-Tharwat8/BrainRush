import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyParticipantCreateWithoutPartyInputSchema } from './PartyParticipantCreateWithoutPartyInputSchema';
import { PartyParticipantUncheckedCreateWithoutPartyInputSchema } from './PartyParticipantUncheckedCreateWithoutPartyInputSchema';
import { PartyParticipantCreateOrConnectWithoutPartyInputSchema } from './PartyParticipantCreateOrConnectWithoutPartyInputSchema';
import { PartyParticipantCreateManyPartyInputEnvelopeSchema } from './PartyParticipantCreateManyPartyInputEnvelopeSchema';
import { PartyParticipantWhereUniqueInputSchema } from './PartyParticipantWhereUniqueInputSchema';

export const PartyParticipantUncheckedCreateNestedManyWithoutPartyInputSchema: z.ZodType<Prisma.PartyParticipantUncheckedCreateNestedManyWithoutPartyInput> = z.strictObject({
  create: z.union([ z.lazy(() => PartyParticipantCreateWithoutPartyInputSchema), z.lazy(() => PartyParticipantCreateWithoutPartyInputSchema).array(), z.lazy(() => PartyParticipantUncheckedCreateWithoutPartyInputSchema), z.lazy(() => PartyParticipantUncheckedCreateWithoutPartyInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => PartyParticipantCreateOrConnectWithoutPartyInputSchema), z.lazy(() => PartyParticipantCreateOrConnectWithoutPartyInputSchema).array() ]).optional(),
  createMany: z.lazy(() => PartyParticipantCreateManyPartyInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => PartyParticipantWhereUniqueInputSchema), z.lazy(() => PartyParticipantWhereUniqueInputSchema).array() ]).optional(),
});

export default PartyParticipantUncheckedCreateNestedManyWithoutPartyInputSchema;
