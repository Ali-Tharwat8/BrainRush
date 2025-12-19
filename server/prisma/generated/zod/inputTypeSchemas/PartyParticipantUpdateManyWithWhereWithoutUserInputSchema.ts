import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyParticipantScalarWhereInputSchema } from './PartyParticipantScalarWhereInputSchema';
import { PartyParticipantUpdateManyMutationInputSchema } from './PartyParticipantUpdateManyMutationInputSchema';
import { PartyParticipantUncheckedUpdateManyWithoutUserInputSchema } from './PartyParticipantUncheckedUpdateManyWithoutUserInputSchema';

export const PartyParticipantUpdateManyWithWhereWithoutUserInputSchema: z.ZodType<Prisma.PartyParticipantUpdateManyWithWhereWithoutUserInput> = z.strictObject({
  where: z.lazy(() => PartyParticipantScalarWhereInputSchema),
  data: z.union([ z.lazy(() => PartyParticipantUpdateManyMutationInputSchema), z.lazy(() => PartyParticipantUncheckedUpdateManyWithoutUserInputSchema) ]),
});

export default PartyParticipantUpdateManyWithWhereWithoutUserInputSchema;
