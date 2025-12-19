import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizQuestionSelectSchema } from '../inputTypeSchemas/QuizQuestionSelectSchema';
import { QuizQuestionIncludeSchema } from '../inputTypeSchemas/QuizQuestionIncludeSchema';

export const QuizQuestionArgsSchema: z.ZodType<Prisma.QuizQuestionDefaultArgs> = z.object({
  select: z.lazy(() => QuizQuestionSelectSchema).optional(),
  include: z.lazy(() => QuizQuestionIncludeSchema).optional(),
}).strict();

export default QuizQuestionArgsSchema;
