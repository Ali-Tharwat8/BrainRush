import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyParticipantCreateWithoutUserInputSchema } from './PartyParticipantCreateWithoutUserInputSchema';
import { PartyParticipantUncheckedCreateWithoutUserInputSchema } from './PartyParticipantUncheckedCreateWithoutUserInputSchema';
import { PartyParticipantCreateOrConnectWithoutUserInputSchema } from './PartyParticipantCreateOrConnectWithoutUserInputSchema';
import { PartyParticipantCreateManyUserInputEnvelopeSchema } from './PartyParticipantCreateManyUserInputEnvelopeSchema';
import { PartyParticipantWhereUniqueInputSchema } from './PartyParticipantWhereUniqueInputSchema';

export const PartyParticipantUncheckedCreateNestedManyWithoutUserInputSchema: z.ZodType<Prisma.PartyParticipantUncheckedCreateNestedManyWithoutUserInput> = z.strictObject({
  create: z.union([ z.lazy(() => PartyParticipantCreateWithoutUserInputSchema), z.lazy(() => PartyParticipantCreateWithoutUserInputSchema).array(), z.lazy(() => PartyParticipantUncheckedCreateWithoutUserInputSchema), z.lazy(() => PartyParticipantUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => PartyParticipantCreateOrConnectWithoutUserInputSchema), z.lazy(() => PartyParticipantCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => PartyParticipantCreateManyUserInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => PartyParticipantWhereUniqueInputSchema), z.lazy(() => PartyParticipantWhereUniqueInputSchema).array() ]).optional(),
});

export default PartyParticipantUncheckedCreateNestedManyWithoutUserInputSchema;
