import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyWhereUniqueInputSchema } from './PartyWhereUniqueInputSchema';
import { PartyCreateWithoutParticipantsInputSchema } from './PartyCreateWithoutParticipantsInputSchema';
import { PartyUncheckedCreateWithoutParticipantsInputSchema } from './PartyUncheckedCreateWithoutParticipantsInputSchema';

export const PartyCreateOrConnectWithoutParticipantsInputSchema: z.ZodType<Prisma.PartyCreateOrConnectWithoutParticipantsInput> = z.strictObject({
  where: z.lazy(() => PartyWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => PartyCreateWithoutParticipantsInputSchema), z.lazy(() => PartyUncheckedCreateWithoutParticipantsInputSchema) ]),
});

export default PartyCreateOrConnectWithoutParticipantsInputSchema;
