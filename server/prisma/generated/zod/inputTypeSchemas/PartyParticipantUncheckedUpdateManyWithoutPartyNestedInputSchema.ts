import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyParticipantCreateWithoutPartyInputSchema } from './PartyParticipantCreateWithoutPartyInputSchema';
import { PartyParticipantUncheckedCreateWithoutPartyInputSchema } from './PartyParticipantUncheckedCreateWithoutPartyInputSchema';
import { PartyParticipantCreateOrConnectWithoutPartyInputSchema } from './PartyParticipantCreateOrConnectWithoutPartyInputSchema';
import { PartyParticipantUpsertWithWhereUniqueWithoutPartyInputSchema } from './PartyParticipantUpsertWithWhereUniqueWithoutPartyInputSchema';
import { PartyParticipantCreateManyPartyInputEnvelopeSchema } from './PartyParticipantCreateManyPartyInputEnvelopeSchema';
import { PartyParticipantWhereUniqueInputSchema } from './PartyParticipantWhereUniqueInputSchema';
import { PartyParticipantUpdateWithWhereUniqueWithoutPartyInputSchema } from './PartyParticipantUpdateWithWhereUniqueWithoutPartyInputSchema';
import { PartyParticipantUpdateManyWithWhereWithoutPartyInputSchema } from './PartyParticipantUpdateManyWithWhereWithoutPartyInputSchema';
import { PartyParticipantScalarWhereInputSchema } from './PartyParticipantScalarWhereInputSchema';

export const PartyParticipantUncheckedUpdateManyWithoutPartyNestedInputSchema: z.ZodType<Prisma.PartyParticipantUncheckedUpdateManyWithoutPartyNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => PartyParticipantCreateWithoutPartyInputSchema), z.lazy(() => PartyParticipantCreateWithoutPartyInputSchema).array(), z.lazy(() => PartyParticipantUncheckedCreateWithoutPartyInputSchema), z.lazy(() => PartyParticipantUncheckedCreateWithoutPartyInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => PartyParticipantCreateOrConnectWithoutPartyInputSchema), z.lazy(() => PartyParticipantCreateOrConnectWithoutPartyInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => PartyParticipantUpsertWithWhereUniqueWithoutPartyInputSchema), z.lazy(() => PartyParticipantUpsertWithWhereUniqueWithoutPartyInputSchema).array() ]).optional(),
  createMany: z.lazy(() => PartyParticipantCreateManyPartyInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => PartyParticipantWhereUniqueInputSchema), z.lazy(() => PartyParticipantWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => PartyParticipantWhereUniqueInputSchema), z.lazy(() => PartyParticipantWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => PartyParticipantWhereUniqueInputSchema), z.lazy(() => PartyParticipantWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => PartyParticipantWhereUniqueInputSchema), z.lazy(() => PartyParticipantWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => PartyParticipantUpdateWithWhereUniqueWithoutPartyInputSchema), z.lazy(() => PartyParticipantUpdateWithWhereUniqueWithoutPartyInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => PartyParticipantUpdateManyWithWhereWithoutPartyInputSchema), z.lazy(() => PartyParticipantUpdateManyWithWhereWithoutPartyInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => PartyParticipantScalarWhereInputSchema), z.lazy(() => PartyParticipantScalarWhereInputSchema).array() ]).optional(),
});

export default PartyParticipantUncheckedUpdateManyWithoutPartyNestedInputSchema;
