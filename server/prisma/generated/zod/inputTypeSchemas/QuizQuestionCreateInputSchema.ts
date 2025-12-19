import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackCreateNestedOneWithoutQuestionsInputSchema } from './QuizPackCreateNestedOneWithoutQuestionsInputSchema';

export const QuizQuestionCreateInputSchema: z.ZodType<Prisma.QuizQuestionCreateInput> = z.strictObject({
  id: z.string().optional(),
  text: z.string().optional().nullable(),
  answer: z.string(),
  createdAt: z.coerce.date().optional(),
  pack: z.lazy(() => QuizPackCreateNestedOneWithoutQuestionsInputSchema),
});

export default QuizQuestionCreateInputSchema;
