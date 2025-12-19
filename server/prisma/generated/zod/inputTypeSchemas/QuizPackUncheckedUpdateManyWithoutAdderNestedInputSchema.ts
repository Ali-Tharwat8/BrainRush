import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackCreateWithoutAdderInputSchema } from './QuizPackCreateWithoutAdderInputSchema';
import { QuizPackUncheckedCreateWithoutAdderInputSchema } from './QuizPackUncheckedCreateWithoutAdderInputSchema';
import { QuizPackCreateOrConnectWithoutAdderInputSchema } from './QuizPackCreateOrConnectWithoutAdderInputSchema';
import { QuizPackUpsertWithWhereUniqueWithoutAdderInputSchema } from './QuizPackUpsertWithWhereUniqueWithoutAdderInputSchema';
import { QuizPackCreateManyAdderInputEnvelopeSchema } from './QuizPackCreateManyAdderInputEnvelopeSchema';
import { QuizPackWhereUniqueInputSchema } from './QuizPackWhereUniqueInputSchema';
import { QuizPackUpdateWithWhereUniqueWithoutAdderInputSchema } from './QuizPackUpdateWithWhereUniqueWithoutAdderInputSchema';
import { QuizPackUpdateManyWithWhereWithoutAdderInputSchema } from './QuizPackUpdateManyWithWhereWithoutAdderInputSchema';
import { QuizPackScalarWhereInputSchema } from './QuizPackScalarWhereInputSchema';

export const QuizPackUncheckedUpdateManyWithoutAdderNestedInputSchema: z.ZodType<Prisma.QuizPackUncheckedUpdateManyWithoutAdderNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => QuizPackCreateWithoutAdderInputSchema), z.lazy(() => QuizPackCreateWithoutAdderInputSchema).array(), z.lazy(() => QuizPackUncheckedCreateWithoutAdderInputSchema), z.lazy(() => QuizPackUncheckedCreateWithoutAdderInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => QuizPackCreateOrConnectWithoutAdderInputSchema), z.lazy(() => QuizPackCreateOrConnectWithoutAdderInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => QuizPackUpsertWithWhereUniqueWithoutAdderInputSchema), z.lazy(() => QuizPackUpsertWithWhereUniqueWithoutAdderInputSchema).array() ]).optional(),
  createMany: z.lazy(() => QuizPackCreateManyAdderInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => QuizPackWhereUniqueInputSchema), z.lazy(() => QuizPackWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => QuizPackWhereUniqueInputSchema), z.lazy(() => QuizPackWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => QuizPackWhereUniqueInputSchema), z.lazy(() => QuizPackWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => QuizPackWhereUniqueInputSchema), z.lazy(() => QuizPackWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => QuizPackUpdateWithWhereUniqueWithoutAdderInputSchema), z.lazy(() => QuizPackUpdateWithWhereUniqueWithoutAdderInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => QuizPackUpdateManyWithWhereWithoutAdderInputSchema), z.lazy(() => QuizPackUpdateManyWithWhereWithoutAdderInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => QuizPackScalarWhereInputSchema), z.lazy(() => QuizPackScalarWhereInputSchema).array() ]).optional(),
});

export default QuizPackUncheckedUpdateManyWithoutAdderNestedInputSchema;
