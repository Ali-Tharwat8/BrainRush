import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizQuestionIncludeSchema } from '../inputTypeSchemas/QuizQuestionIncludeSchema'
import { QuizQuestionCreateInputSchema } from '../inputTypeSchemas/QuizQuestionCreateInputSchema'
import { QuizQuestionUncheckedCreateInputSchema } from '../inputTypeSchemas/QuizQuestionUncheckedCreateInputSchema'
import { QuizPackArgsSchema } from "../outputTypeSchemas/QuizPackArgsSchema"
// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const QuizQuestionSelectSchema: z.ZodType<Prisma.QuizQuestionSelect> = z.object({
  id: z.boolean().optional(),
  text: z.boolean().optional(),
  answer: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  packId: z.boolean().optional(),
  pack: z.union([z.boolean(),z.lazy(() => QuizPackArgsSchema)]).optional(),
}).strict()

export const QuizQuestionCreateArgsSchema: z.ZodType<Prisma.QuizQuestionCreateArgs> = z.object({
  select: QuizQuestionSelectSchema.optional(),
  include: z.lazy(() => QuizQuestionIncludeSchema).optional(),
  data: z.union([ QuizQuestionCreateInputSchema, QuizQuestionUncheckedCreateInputSchema ]),
}).strict();

export default QuizQuestionCreateArgsSchema;
