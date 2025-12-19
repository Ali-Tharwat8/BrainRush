import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyUpdateWithoutParticipantsInputSchema } from './PartyUpdateWithoutParticipantsInputSchema';
import { PartyUncheckedUpdateWithoutParticipantsInputSchema } from './PartyUncheckedUpdateWithoutParticipantsInputSchema';
import { PartyCreateWithoutParticipantsInputSchema } from './PartyCreateWithoutParticipantsInputSchema';
import { PartyUncheckedCreateWithoutParticipantsInputSchema } from './PartyUncheckedCreateWithoutParticipantsInputSchema';
import { PartyWhereInputSchema } from './PartyWhereInputSchema';

export const PartyUpsertWithoutParticipantsInputSchema: z.ZodType<Prisma.PartyUpsertWithoutParticipantsInput> = z.strictObject({
  update: z.union([ z.lazy(() => PartyUpdateWithoutParticipantsInputSchema), z.lazy(() => PartyUncheckedUpdateWithoutParticipantsInputSchema) ]),
  create: z.union([ z.lazy(() => PartyCreateWithoutParticipantsInputSchema), z.lazy(() => PartyUncheckedCreateWithoutParticipantsInputSchema) ]),
  where: z.lazy(() => PartyWhereInputSchema).optional(),
});

export default PartyUpsertWithoutParticipantsInputSchema;
