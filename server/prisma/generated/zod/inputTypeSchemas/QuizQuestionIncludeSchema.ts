import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizPackArgsSchema } from "../outputTypeSchemas/QuizPackArgsSchema"

export const QuizQuestionIncludeSchema: z.ZodType<Prisma.QuizQuestionInclude> = z.object({
  pack: z.union([z.boolean(),z.lazy(() => QuizPackArgsSchema)]).optional(),
}).strict();

export default QuizQuestionIncludeSchema;
