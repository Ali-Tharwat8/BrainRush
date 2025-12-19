import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyParticipantScalarWhereInputSchema } from './PartyParticipantScalarWhereInputSchema';
import { PartyParticipantUpdateManyMutationInputSchema } from './PartyParticipantUpdateManyMutationInputSchema';
import { PartyParticipantUncheckedUpdateManyWithoutPartyInputSchema } from './PartyParticipantUncheckedUpdateManyWithoutPartyInputSchema';

export const PartyParticipantUpdateManyWithWhereWithoutPartyInputSchema: z.ZodType<Prisma.PartyParticipantUpdateManyWithWhereWithoutPartyInput> = z.strictObject({
  where: z.lazy(() => PartyParticipantScalarWhereInputSchema),
  data: z.union([ z.lazy(() => PartyParticipantUpdateManyMutationInputSchema), z.lazy(() => PartyParticipantUncheckedUpdateManyWithoutPartyInputSchema) ]),
});

export default PartyParticipantUpdateManyWithWhereWithoutPartyInputSchema;
