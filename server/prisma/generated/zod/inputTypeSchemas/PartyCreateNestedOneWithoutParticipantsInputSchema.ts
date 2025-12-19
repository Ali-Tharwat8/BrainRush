import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyCreateWithoutParticipantsInputSchema } from './PartyCreateWithoutParticipantsInputSchema';
import { PartyUncheckedCreateWithoutParticipantsInputSchema } from './PartyUncheckedCreateWithoutParticipantsInputSchema';
import { PartyCreateOrConnectWithoutParticipantsInputSchema } from './PartyCreateOrConnectWithoutParticipantsInputSchema';
import { PartyWhereUniqueInputSchema } from './PartyWhereUniqueInputSchema';

export const PartyCreateNestedOneWithoutParticipantsInputSchema: z.ZodType<Prisma.PartyCreateNestedOneWithoutParticipantsInput> = z.strictObject({
  create: z.union([ z.lazy(() => PartyCreateWithoutParticipantsInputSchema), z.lazy(() => PartyUncheckedCreateWithoutParticipantsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => PartyCreateOrConnectWithoutParticipantsInputSchema).optional(),
  connect: z.lazy(() => PartyWhereUniqueInputSchema).optional(),
});

export default PartyCreateNestedOneWithoutParticipantsInputSchema;
