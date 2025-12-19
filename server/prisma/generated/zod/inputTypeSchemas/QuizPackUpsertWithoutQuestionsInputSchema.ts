import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackUpdateWithoutQuestionsInputSchema } from './QuizPackUpdateWithoutQuestionsInputSchema';
import { QuizPackUncheckedUpdateWithoutQuestionsInputSchema } from './QuizPackUncheckedUpdateWithoutQuestionsInputSchema';
import { QuizPackCreateWithoutQuestionsInputSchema } from './QuizPackCreateWithoutQuestionsInputSchema';
import { QuizPackUncheckedCreateWithoutQuestionsInputSchema } from './QuizPackUncheckedCreateWithoutQuestionsInputSchema';
import { QuizPackWhereInputSchema } from './QuizPackWhereInputSchema';

export const QuizPackUpsertWithoutQuestionsInputSchema: z.ZodType<Prisma.QuizPackUpsertWithoutQuestionsInput> = z.strictObject({
  update: z.union([ z.lazy(() => QuizPackUpdateWithoutQuestionsInputSchema), z.lazy(() => QuizPackUncheckedUpdateWithoutQuestionsInputSchema) ]),
  create: z.union([ z.lazy(() => QuizPackCreateWithoutQuestionsInputSchema), z.lazy(() => QuizPackUncheckedCreateWithoutQuestionsInputSchema) ]),
  where: z.lazy(() => QuizPackWhereInputSchema).optional(),
});

export default QuizPackUpsertWithoutQuestionsInputSchema;
