import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { WordWhereUniqueInputSchema } from './WordWhereUniqueInputSchema';
import { WordUpdateWithoutAddedByInputSchema } from './WordUpdateWithoutAddedByInputSchema';
import { WordUncheckedUpdateWithoutAddedByInputSchema } from './WordUncheckedUpdateWithoutAddedByInputSchema';
import { WordCreateWithoutAddedByInputSchema } from './WordCreateWithoutAddedByInputSchema';
import { WordUncheckedCreateWithoutAddedByInputSchema } from './WordUncheckedCreateWithoutAddedByInputSchema';

export const WordUpsertWithWhereUniqueWithoutAddedByInputSchema: z.ZodType<Prisma.WordUpsertWithWhereUniqueWithoutAddedByInput> = z.strictObject({
  where: z.lazy(() => WordWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => WordUpdateWithoutAddedByInputSchema), z.lazy(() => WordUncheckedUpdateWithoutAddedByInputSchema) ]),
  create: z.union([ z.lazy(() => WordCreateWithoutAddedByInputSchema), z.lazy(() => WordUncheckedCreateWithoutAddedByInputSchema) ]),
});

export default WordUpsertWithWhereUniqueWithoutAddedByInputSchema;
