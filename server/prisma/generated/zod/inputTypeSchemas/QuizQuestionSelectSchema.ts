import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizPackArgsSchema } from "../outputTypeSchemas/QuizPackArgsSchema"

export const QuizQuestionSelectSchema: z.ZodType<Prisma.QuizQuestionSelect> = z.object({
  id: z.boolean().optional(),
  text: z.boolean().optional(),
  answer: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  packId: z.boolean().optional(),
  pack: z.union([z.boolean(),z.lazy(() => QuizPackArgsSchema)]).optional(),
}).strict()

export default QuizQuestionSelectSchema;
