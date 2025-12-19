import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyParticipantCreateWithoutUserInputSchema } from './PartyParticipantCreateWithoutUserInputSchema';
import { PartyParticipantUncheckedCreateWithoutUserInputSchema } from './PartyParticipantUncheckedCreateWithoutUserInputSchema';
import { PartyParticipantCreateOrConnectWithoutUserInputSchema } from './PartyParticipantCreateOrConnectWithoutUserInputSchema';
import { PartyParticipantUpsertWithWhereUniqueWithoutUserInputSchema } from './PartyParticipantUpsertWithWhereUniqueWithoutUserInputSchema';
import { PartyParticipantCreateManyUserInputEnvelopeSchema } from './PartyParticipantCreateManyUserInputEnvelopeSchema';
import { PartyParticipantWhereUniqueInputSchema } from './PartyParticipantWhereUniqueInputSchema';
import { PartyParticipantUpdateWithWhereUniqueWithoutUserInputSchema } from './PartyParticipantUpdateWithWhereUniqueWithoutUserInputSchema';
import { PartyParticipantUpdateManyWithWhereWithoutUserInputSchema } from './PartyParticipantUpdateManyWithWhereWithoutUserInputSchema';
import { PartyParticipantScalarWhereInputSchema } from './PartyParticipantScalarWhereInputSchema';

export const PartyParticipantUncheckedUpdateManyWithoutUserNestedInputSchema: z.ZodType<Prisma.PartyParticipantUncheckedUpdateManyWithoutUserNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => PartyParticipantCreateWithoutUserInputSchema), z.lazy(() => PartyParticipantCreateWithoutUserInputSchema).array(), z.lazy(() => PartyParticipantUncheckedCreateWithoutUserInputSchema), z.lazy(() => PartyParticipantUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => PartyParticipantCreateOrConnectWithoutUserInputSchema), z.lazy(() => PartyParticipantCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => PartyParticipantUpsertWithWhereUniqueWithoutUserInputSchema), z.lazy(() => PartyParticipantUpsertWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => PartyParticipantCreateManyUserInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => PartyParticipantWhereUniqueInputSchema), z.lazy(() => PartyParticipantWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => PartyParticipantWhereUniqueInputSchema), z.lazy(() => PartyParticipantWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => PartyParticipantWhereUniqueInputSchema), z.lazy(() => PartyParticipantWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => PartyParticipantWhereUniqueInputSchema), z.lazy(() => PartyParticipantWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => PartyParticipantUpdateWithWhereUniqueWithoutUserInputSchema), z.lazy(() => PartyParticipantUpdateWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => PartyParticipantUpdateManyWithWhereWithoutUserInputSchema), z.lazy(() => PartyParticipantUpdateManyWithWhereWithoutUserInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => PartyParticipantScalarWhereInputSchema), z.lazy(() => PartyParticipantScalarWhereInputSchema).array() ]).optional(),
});

export default PartyParticipantUncheckedUpdateManyWithoutUserNestedInputSchema;
