import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { WordWhereUniqueInputSchema } from './WordWhereUniqueInputSchema';
import { WordCreateWithoutAddedByInputSchema } from './WordCreateWithoutAddedByInputSchema';
import { WordUncheckedCreateWithoutAddedByInputSchema } from './WordUncheckedCreateWithoutAddedByInputSchema';

export const WordCreateOrConnectWithoutAddedByInputSchema: z.ZodType<Prisma.WordCreateOrConnectWithoutAddedByInput> = z.strictObject({
  where: z.lazy(() => WordWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => WordCreateWithoutAddedByInputSchema), z.lazy(() => WordUncheckedCreateWithoutAddedByInputSchema) ]),
});

export default WordCreateOrConnectWithoutAddedByInputSchema;
