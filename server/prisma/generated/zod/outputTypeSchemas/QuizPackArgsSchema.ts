import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizPackSelectSchema } from '../inputTypeSchemas/QuizPackSelectSchema';
import { QuizPackIncludeSchema } from '../inputTypeSchemas/QuizPackIncludeSchema';

export const QuizPackArgsSchema: z.ZodType<Prisma.QuizPackDefaultArgs> = z.object({
  select: z.lazy(() => QuizPackSelectSchema).optional(),
  include: z.lazy(() => QuizPackIncludeSchema).optional(),
}).strict();

export default QuizPackArgsSchema;
