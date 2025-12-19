import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackWhereInputSchema } from './QuizPackWhereInputSchema';
import { QuizPackUpdateWithoutQuestionsInputSchema } from './QuizPackUpdateWithoutQuestionsInputSchema';
import { QuizPackUncheckedUpdateWithoutQuestionsInputSchema } from './QuizPackUncheckedUpdateWithoutQuestionsInputSchema';

export const QuizPackUpdateToOneWithWhereWithoutQuestionsInputSchema: z.ZodType<Prisma.QuizPackUpdateToOneWithWhereWithoutQuestionsInput> = z.strictObject({
  where: z.lazy(() => QuizPackWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => QuizPackUpdateWithoutQuestionsInputSchema), z.lazy(() => QuizPackUncheckedUpdateWithoutQuestionsInputSchema) ]),
});

export default QuizPackUpdateToOneWithWhereWithoutQuestionsInputSchema;
