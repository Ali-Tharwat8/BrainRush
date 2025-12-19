import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { WordScalarWhereInputSchema } from './WordScalarWhereInputSchema';
import { WordUpdateManyMutationInputSchema } from './WordUpdateManyMutationInputSchema';
import { WordUncheckedUpdateManyWithoutAddedByInputSchema } from './WordUncheckedUpdateManyWithoutAddedByInputSchema';

export const WordUpdateManyWithWhereWithoutAddedByInputSchema: z.ZodType<Prisma.WordUpdateManyWithWhereWithoutAddedByInput> = z.strictObject({
  where: z.lazy(() => WordScalarWhereInputSchema),
  data: z.union([ z.lazy(() => WordUpdateManyMutationInputSchema), z.lazy(() => WordUncheckedUpdateManyWithoutAddedByInputSchema) ]),
});

export default WordUpdateManyWithWhereWithoutAddedByInputSchema;
