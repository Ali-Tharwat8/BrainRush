import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { WordCreateWithoutAddedByInputSchema } from './WordCreateWithoutAddedByInputSchema';
import { WordUncheckedCreateWithoutAddedByInputSchema } from './WordUncheckedCreateWithoutAddedByInputSchema';
import { WordCreateOrConnectWithoutAddedByInputSchema } from './WordCreateOrConnectWithoutAddedByInputSchema';
import { WordCreateManyAddedByInputEnvelopeSchema } from './WordCreateManyAddedByInputEnvelopeSchema';
import { WordWhereUniqueInputSchema } from './WordWhereUniqueInputSchema';

export const WordUncheckedCreateNestedManyWithoutAddedByInputSchema: z.ZodType<Prisma.WordUncheckedCreateNestedManyWithoutAddedByInput> = z.strictObject({
  create: z.union([ z.lazy(() => WordCreateWithoutAddedByInputSchema), z.lazy(() => WordCreateWithoutAddedByInputSchema).array(), z.lazy(() => WordUncheckedCreateWithoutAddedByInputSchema), z.lazy(() => WordUncheckedCreateWithoutAddedByInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => WordCreateOrConnectWithoutAddedByInputSchema), z.lazy(() => WordCreateOrConnectWithoutAddedByInputSchema).array() ]).optional(),
  createMany: z.lazy(() => WordCreateManyAddedByInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => WordWhereUniqueInputSchema), z.lazy(() => WordWhereUniqueInputSchema).array() ]).optional(),
});

export default WordUncheckedCreateNestedManyWithoutAddedByInputSchema;
