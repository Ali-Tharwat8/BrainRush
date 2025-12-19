import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackCreateWithoutQuestionsInputSchema } from './QuizPackCreateWithoutQuestionsInputSchema';
import { QuizPackUncheckedCreateWithoutQuestionsInputSchema } from './QuizPackUncheckedCreateWithoutQuestionsInputSchema';
import { QuizPackCreateOrConnectWithoutQuestionsInputSchema } from './QuizPackCreateOrConnectWithoutQuestionsInputSchema';
import { QuizPackUpsertWithoutQuestionsInputSchema } from './QuizPackUpsertWithoutQuestionsInputSchema';
import { QuizPackWhereUniqueInputSchema } from './QuizPackWhereUniqueInputSchema';
import { QuizPackUpdateToOneWithWhereWithoutQuestionsInputSchema } from './QuizPackUpdateToOneWithWhereWithoutQuestionsInputSchema';
import { QuizPackUpdateWithoutQuestionsInputSchema } from './QuizPackUpdateWithoutQuestionsInputSchema';
import { QuizPackUncheckedUpdateWithoutQuestionsInputSchema } from './QuizPackUncheckedUpdateWithoutQuestionsInputSchema';

export const QuizPackUpdateOneRequiredWithoutQuestionsNestedInputSchema: z.ZodType<Prisma.QuizPackUpdateOneRequiredWithoutQuestionsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => QuizPackCreateWithoutQuestionsInputSchema), z.lazy(() => QuizPackUncheckedCreateWithoutQuestionsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => QuizPackCreateOrConnectWithoutQuestionsInputSchema).optional(),
  upsert: z.lazy(() => QuizPackUpsertWithoutQuestionsInputSchema).optional(),
  connect: z.lazy(() => QuizPackWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => QuizPackUpdateToOneWithWhereWithoutQuestionsInputSchema), z.lazy(() => QuizPackUpdateWithoutQuestionsInputSchema), z.lazy(() => QuizPackUncheckedUpdateWithoutQuestionsInputSchema) ]).optional(),
});

export default QuizPackUpdateOneRequiredWithoutQuestionsNestedInputSchema;
