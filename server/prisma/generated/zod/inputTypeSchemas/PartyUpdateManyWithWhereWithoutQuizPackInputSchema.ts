import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyScalarWhereInputSchema } from './PartyScalarWhereInputSchema';
import { PartyUpdateManyMutationInputSchema } from './PartyUpdateManyMutationInputSchema';
import { PartyUncheckedUpdateManyWithoutQuizPackInputSchema } from './PartyUncheckedUpdateManyWithoutQuizPackInputSchema';

export const PartyUpdateManyWithWhereWithoutQuizPackInputSchema: z.ZodType<Prisma.PartyUpdateManyWithWhereWithoutQuizPackInput> = z.strictObject({
  where: z.lazy(() => PartyScalarWhereInputSchema),
  data: z.union([ z.lazy(() => PartyUpdateManyMutationInputSchema), z.lazy(() => PartyUncheckedUpdateManyWithoutQuizPackInputSchema) ]),
});

export default PartyUpdateManyWithWhereWithoutQuizPackInputSchema;
