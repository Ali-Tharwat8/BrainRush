import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { WordCreateWithoutAddedByInputSchema } from './WordCreateWithoutAddedByInputSchema';
import { WordUncheckedCreateWithoutAddedByInputSchema } from './WordUncheckedCreateWithoutAddedByInputSchema';
import { WordCreateOrConnectWithoutAddedByInputSchema } from './WordCreateOrConnectWithoutAddedByInputSchema';
import { WordUpsertWithWhereUniqueWithoutAddedByInputSchema } from './WordUpsertWithWhereUniqueWithoutAddedByInputSchema';
import { WordCreateManyAddedByInputEnvelopeSchema } from './WordCreateManyAddedByInputEnvelopeSchema';
import { WordWhereUniqueInputSchema } from './WordWhereUniqueInputSchema';
import { WordUpdateWithWhereUniqueWithoutAddedByInputSchema } from './WordUpdateWithWhereUniqueWithoutAddedByInputSchema';
import { WordUpdateManyWithWhereWithoutAddedByInputSchema } from './WordUpdateManyWithWhereWithoutAddedByInputSchema';
import { WordScalarWhereInputSchema } from './WordScalarWhereInputSchema';

export const WordUncheckedUpdateManyWithoutAddedByNestedInputSchema: z.ZodType<Prisma.WordUncheckedUpdateManyWithoutAddedByNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => WordCreateWithoutAddedByInputSchema), z.lazy(() => WordCreateWithoutAddedByInputSchema).array(), z.lazy(() => WordUncheckedCreateWithoutAddedByInputSchema), z.lazy(() => WordUncheckedCreateWithoutAddedByInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => WordCreateOrConnectWithoutAddedByInputSchema), z.lazy(() => WordCreateOrConnectWithoutAddedByInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => WordUpsertWithWhereUniqueWithoutAddedByInputSchema), z.lazy(() => WordUpsertWithWhereUniqueWithoutAddedByInputSchema).array() ]).optional(),
  createMany: z.lazy(() => WordCreateManyAddedByInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => WordWhereUniqueInputSchema), z.lazy(() => WordWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => WordWhereUniqueInputSchema), z.lazy(() => WordWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => WordWhereUniqueInputSchema), z.lazy(() => WordWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => WordWhereUniqueInputSchema), z.lazy(() => WordWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => WordUpdateWithWhereUniqueWithoutAddedByInputSchema), z.lazy(() => WordUpdateWithWhereUniqueWithoutAddedByInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => WordUpdateManyWithWhereWithoutAddedByInputSchema), z.lazy(() => WordUpdateManyWithWhereWithoutAddedByInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => WordScalarWhereInputSchema), z.lazy(() => WordScalarWhereInputSchema).array() ]).optional(),
});

export default WordUncheckedUpdateManyWithoutAddedByNestedInputSchema;
