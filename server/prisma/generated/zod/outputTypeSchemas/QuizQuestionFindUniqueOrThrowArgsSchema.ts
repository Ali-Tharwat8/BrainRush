import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizQuestionIncludeSchema } from '../inputTypeSchemas/QuizQuestionIncludeSchema'
import { QuizQuestionWhereUniqueInputSchema } from '../inputTypeSchemas/QuizQuestionWhereUniqueInputSchema'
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

export const QuizQuestionFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.QuizQuestionFindUniqueOrThrowArgs> = z.object({
  select: QuizQuestionSelectSchema.optional(),
  include: z.lazy(() => QuizQuestionIncludeSchema).optional(),
  where: QuizQuestionWhereUniqueInputSchema, 
}).strict();

export default QuizQuestionFindUniqueOrThrowArgsSchema;
