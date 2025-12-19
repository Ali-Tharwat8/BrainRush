import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyParticipantWhereUniqueInputSchema } from './PartyParticipantWhereUniqueInputSchema';
import { PartyParticipantCreateWithoutUserInputSchema } from './PartyParticipantCreateWithoutUserInputSchema';
import { PartyParticipantUncheckedCreateWithoutUserInputSchema } from './PartyParticipantUncheckedCreateWithoutUserInputSchema';

export const PartyParticipantCreateOrConnectWithoutUserInputSchema: z.ZodType<Prisma.PartyParticipantCreateOrConnectWithoutUserInput> = z.strictObject({
  where: z.lazy(() => PartyParticipantWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => PartyParticipantCreateWithoutUserInputSchema), z.lazy(() => PartyParticipantUncheckedCreateWithoutUserInputSchema) ]),
});

export default PartyParticipantCreateOrConnectWithoutUserInputSchema;
