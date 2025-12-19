import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizQuestionCreateWithoutPackInputSchema } from './QuizQuestionCreateWithoutPackInputSchema';
import { QuizQuestionUncheckedCreateWithoutPackInputSchema } from './QuizQuestionUncheckedCreateWithoutPackInputSchema';
import { QuizQuestionCreateOrConnectWithoutPackInputSchema } from './QuizQuestionCreateOrConnectWithoutPackInputSchema';
import { QuizQuestionUpsertWithWhereUniqueWithoutPackInputSchema } from './QuizQuestionUpsertWithWhereUniqueWithoutPackInputSchema';
import { QuizQuestionCreateManyPackInputEnvelopeSchema } from './QuizQuestionCreateManyPackInputEnvelopeSchema';
import { QuizQuestionWhereUniqueInputSchema } from './QuizQuestionWhereUniqueInputSchema';
import { QuizQuestionUpdateWithWhereUniqueWithoutPackInputSchema } from './QuizQuestionUpdateWithWhereUniqueWithoutPackInputSchema';
import { QuizQuestionUpdateManyWithWhereWithoutPackInputSchema } from './QuizQuestionUpdateManyWithWhereWithoutPackInputSchema';
import { QuizQuestionScalarWhereInputSchema } from './QuizQuestionScalarWhereInputSchema';

export const QuizQuestionUncheckedUpdateManyWithoutPackNestedInputSchema: z.ZodType<Prisma.QuizQuestionUncheckedUpdateManyWithoutPackNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => QuizQuestionCreateWithoutPackInputSchema), z.lazy(() => QuizQuestionCreateWithoutPackInputSchema).array(), z.lazy(() => QuizQuestionUncheckedCreateWithoutPackInputSchema), z.lazy(() => QuizQuestionUncheckedCreateWithoutPackInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => QuizQuestionCreateOrConnectWithoutPackInputSchema), z.lazy(() => QuizQuestionCreateOrConnectWithoutPackInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => QuizQuestionUpsertWithWhereUniqueWithoutPackInputSchema), z.lazy(() => QuizQuestionUpsertWithWhereUniqueWithoutPackInputSchema).array() ]).optional(),
  createMany: z.lazy(() => QuizQuestionCreateManyPackInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => QuizQuestionWhereUniqueInputSchema), z.lazy(() => QuizQuestionWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => QuizQuestionWhereUniqueInputSchema), z.lazy(() => QuizQuestionWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => QuizQuestionWhereUniqueInputSchema), z.lazy(() => QuizQuestionWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => QuizQuestionWhereUniqueInputSchema), z.lazy(() => QuizQuestionWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => QuizQuestionUpdateWithWhereUniqueWithoutPackInputSchema), z.lazy(() => QuizQuestionUpdateWithWhereUniqueWithoutPackInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => QuizQuestionUpdateManyWithWhereWithoutPackInputSchema), z.lazy(() => QuizQuestionUpdateManyWithWhereWithoutPackInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => QuizQuestionScalarWhereInputSchema), z.lazy(() => QuizQuestionScalarWhereInputSchema).array() ]).optional(),
});

export default QuizQuestionUncheckedUpdateManyWithoutPackNestedInputSchema;
