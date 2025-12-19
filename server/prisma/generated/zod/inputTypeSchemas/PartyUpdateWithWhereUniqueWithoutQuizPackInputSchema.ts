import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyWhereUniqueInputSchema } from './PartyWhereUniqueInputSchema';
import { PartyUpdateWithoutQuizPackInputSchema } from './PartyUpdateWithoutQuizPackInputSchema';
import { PartyUncheckedUpdateWithoutQuizPackInputSchema } from './PartyUncheckedUpdateWithoutQuizPackInputSchema';

export const PartyUpdateWithWhereUniqueWithoutQuizPackInputSchema: z.ZodType<Prisma.PartyUpdateWithWhereUniqueWithoutQuizPackInput> = z.strictObject({
  where: z.lazy(() => PartyWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => PartyUpdateWithoutQuizPackInputSchema), z.lazy(() => PartyUncheckedUpdateWithoutQuizPackInputSchema) ]),
});

export default PartyUpdateWithWhereUniqueWithoutQuizPackInputSchema;
