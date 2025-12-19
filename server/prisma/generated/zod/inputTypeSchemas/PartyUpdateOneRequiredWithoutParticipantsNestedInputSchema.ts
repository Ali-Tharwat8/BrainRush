import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyCreateWithoutParticipantsInputSchema } from './PartyCreateWithoutParticipantsInputSchema';
import { PartyUncheckedCreateWithoutParticipantsInputSchema } from './PartyUncheckedCreateWithoutParticipantsInputSchema';
import { PartyCreateOrConnectWithoutParticipantsInputSchema } from './PartyCreateOrConnectWithoutParticipantsInputSchema';
import { PartyUpsertWithoutParticipantsInputSchema } from './PartyUpsertWithoutParticipantsInputSchema';
import { PartyWhereUniqueInputSchema } from './PartyWhereUniqueInputSchema';
import { PartyUpdateToOneWithWhereWithoutParticipantsInputSchema } from './PartyUpdateToOneWithWhereWithoutParticipantsInputSchema';
import { PartyUpdateWithoutParticipantsInputSchema } from './PartyUpdateWithoutParticipantsInputSchema';
import { PartyUncheckedUpdateWithoutParticipantsInputSchema } from './PartyUncheckedUpdateWithoutParticipantsInputSchema';

export const PartyUpdateOneRequiredWithoutParticipantsNestedInputSchema: z.ZodType<Prisma.PartyUpdateOneRequiredWithoutParticipantsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => PartyCreateWithoutParticipantsInputSchema), z.lazy(() => PartyUncheckedCreateWithoutParticipantsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => PartyCreateOrConnectWithoutParticipantsInputSchema).optional(),
  upsert: z.lazy(() => PartyUpsertWithoutParticipantsInputSchema).optional(),
  connect: z.lazy(() => PartyWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => PartyUpdateToOneWithWhereWithoutParticipantsInputSchema), z.lazy(() => PartyUpdateWithoutParticipantsInputSchema), z.lazy(() => PartyUncheckedUpdateWithoutParticipantsInputSchema) ]).optional(),
});

export default PartyUpdateOneRequiredWithoutParticipantsNestedInputSchema;
