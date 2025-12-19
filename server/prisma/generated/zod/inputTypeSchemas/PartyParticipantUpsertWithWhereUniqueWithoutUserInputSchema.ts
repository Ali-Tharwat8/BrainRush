import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyParticipantWhereUniqueInputSchema } from './PartyParticipantWhereUniqueInputSchema';
import { PartyParticipantUpdateWithoutUserInputSchema } from './PartyParticipantUpdateWithoutUserInputSchema';
import { PartyParticipantUncheckedUpdateWithoutUserInputSchema } from './PartyParticipantUncheckedUpdateWithoutUserInputSchema';
import { PartyParticipantCreateWithoutUserInputSchema } from './PartyParticipantCreateWithoutUserInputSchema';
import { PartyParticipantUncheckedCreateWithoutUserInputSchema } from './PartyParticipantUncheckedCreateWithoutUserInputSchema';

export const PartyParticipantUpsertWithWhereUniqueWithoutUserInputSchema: z.ZodType<Prisma.PartyParticipantUpsertWithWhereUniqueWithoutUserInput> = z.strictObject({
  where: z.lazy(() => PartyParticipantWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => PartyParticipantUpdateWithoutUserInputSchema), z.lazy(() => PartyParticipantUncheckedUpdateWithoutUserInputSchema) ]),
  create: z.union([ z.lazy(() => PartyParticipantCreateWithoutUserInputSchema), z.lazy(() => PartyParticipantUncheckedCreateWithoutUserInputSchema) ]),
});

export default PartyParticipantUpsertWithWhereUniqueWithoutUserInputSchema;
