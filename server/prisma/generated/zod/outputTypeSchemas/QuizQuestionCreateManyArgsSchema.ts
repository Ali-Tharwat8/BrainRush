import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizQuestionCreateManyInputSchema } from '../inputTypeSchemas/QuizQuestionCreateManyInputSchema'

export const QuizQuestionCreateManyArgsSchema: z.ZodType<Prisma.QuizQuestionCreateManyArgs> = z.object({
  data: z.union([ QuizQuestionCreateManyInputSchema, QuizQuestionCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export default QuizQuestionCreateManyArgsSchema;
