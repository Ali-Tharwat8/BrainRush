import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizQuestionWhereInputSchema } from './QuizQuestionWhereInputSchema';

export const QuizQuestionListRelationFilterSchema: z.ZodType<Prisma.QuizQuestionListRelationFilter> = z.strictObject({
  every: z.lazy(() => QuizQuestionWhereInputSchema).optional(),
  some: z.lazy(() => QuizQuestionWhereInputSchema).optional(),
  none: z.lazy(() => QuizQuestionWhereInputSchema).optional(),
});

export default QuizQuestionListRelationFilterSchema;
