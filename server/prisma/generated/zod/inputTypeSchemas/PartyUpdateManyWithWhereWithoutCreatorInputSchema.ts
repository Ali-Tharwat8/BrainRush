import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyScalarWhereInputSchema } from './PartyScalarWhereInputSchema';
import { PartyUpdateManyMutationInputSchema } from './PartyUpdateManyMutationInputSchema';
import { PartyUncheckedUpdateManyWithoutCreatorInputSchema } from './PartyUncheckedUpdateManyWithoutCreatorInputSchema';

export const PartyUpdateManyWithWhereWithoutCreatorInputSchema: z.ZodType<Prisma.PartyUpdateManyWithWhereWithoutCreatorInput> = z.strictObject({
  where: z.lazy(() => PartyScalarWhereInputSchema),
  data: z.union([ z.lazy(() => PartyUpdateManyMutationInputSchema), z.lazy(() => PartyUncheckedUpdateManyWithoutCreatorInputSchema) ]),
});

export default PartyUpdateManyWithWhereWithoutCreatorInputSchema;
