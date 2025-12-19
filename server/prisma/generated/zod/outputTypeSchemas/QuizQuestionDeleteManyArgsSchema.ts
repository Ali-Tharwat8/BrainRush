import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizQuestionWhereInputSchema } from '../inputTypeSchemas/QuizQuestionWhereInputSchema'

export const QuizQuestionDeleteManyArgsSchema: z.ZodType<Prisma.QuizQuestionDeleteManyArgs> = z.object({
  where: QuizQuestionWhereInputSchema.optional(), 
}).strict();

export default QuizQuestionDeleteManyArgsSchema;
