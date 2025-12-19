import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyWhereInputSchema } from './PartyWhereInputSchema';
import { PartyUpdateWithoutParticipantsInputSchema } from './PartyUpdateWithoutParticipantsInputSchema';
import { PartyUncheckedUpdateWithoutParticipantsInputSchema } from './PartyUncheckedUpdateWithoutParticipantsInputSchema';

export const PartyUpdateToOneWithWhereWithoutParticipantsInputSchema: z.ZodType<Prisma.PartyUpdateToOneWithWhereWithoutParticipantsInput> = z.strictObject({
  where: z.lazy(() => PartyWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => PartyUpdateWithoutParticipantsInputSchema), z.lazy(() => PartyUncheckedUpdateWithoutParticipantsInputSchema) ]),
});

export default PartyUpdateToOneWithWhereWithoutParticipantsInputSchema;
