import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyWhereUniqueInputSchema } from './PartyWhereUniqueInputSchema';
import { PartyUpdateWithoutCreatorInputSchema } from './PartyUpdateWithoutCreatorInputSchema';
import { PartyUncheckedUpdateWithoutCreatorInputSchema } from './PartyUncheckedUpdateWithoutCreatorInputSchema';

export const PartyUpdateWithWhereUniqueWithoutCreatorInputSchema: z.ZodType<Prisma.PartyUpdateWithWhereUniqueWithoutCreatorInput> = z.strictObject({
  where: z.lazy(() => PartyWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => PartyUpdateWithoutCreatorInputSchema), z.lazy(() => PartyUncheckedUpdateWithoutCreatorInputSchema) ]),
});

export default PartyUpdateWithWhereUniqueWithoutCreatorInputSchema;
