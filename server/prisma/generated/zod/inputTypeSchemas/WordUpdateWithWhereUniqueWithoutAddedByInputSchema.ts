import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { WordWhereUniqueInputSchema } from './WordWhereUniqueInputSchema';
import { WordUpdateWithoutAddedByInputSchema } from './WordUpdateWithoutAddedByInputSchema';
import { WordUncheckedUpdateWithoutAddedByInputSchema } from './WordUncheckedUpdateWithoutAddedByInputSchema';

export const WordUpdateWithWhereUniqueWithoutAddedByInputSchema: z.ZodType<Prisma.WordUpdateWithWhereUniqueWithoutAddedByInput> = z.strictObject({
  where: z.lazy(() => WordWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => WordUpdateWithoutAddedByInputSchema), z.lazy(() => WordUncheckedUpdateWithoutAddedByInputSchema) ]),
});

export default WordUpdateWithWhereUniqueWithoutAddedByInputSchema;
