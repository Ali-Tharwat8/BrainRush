import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyParticipantWhereUniqueInputSchema } from './PartyParticipantWhereUniqueInputSchema';
import { PartyParticipantUpdateWithoutUserInputSchema } from './PartyParticipantUpdateWithoutUserInputSchema';
import { PartyParticipantUncheckedUpdateWithoutUserInputSchema } from './PartyParticipantUncheckedUpdateWithoutUserInputSchema';

export const PartyParticipantUpdateWithWhereUniqueWithoutUserInputSchema: z.ZodType<Prisma.PartyParticipantUpdateWithWhereUniqueWithoutUserInput> = z.strictObject({
  where: z.lazy(() => PartyParticipantWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => PartyParticipantUpdateWithoutUserInputSchema), z.lazy(() => PartyParticipantUncheckedUpdateWithoutUserInputSchema) ]),
});

export default PartyParticipantUpdateWithWhereUniqueWithoutUserInputSchema;
