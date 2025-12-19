import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizQuestionCreateManyInputSchema } from '../inputTypeSchemas/QuizQuestionCreateManyInputSchema'

export const QuizQuestionCreateManyAndReturnArgsSchema: z.ZodType<Prisma.QuizQuestionCreateManyAndReturnArgs> = z.object({
  data: z.union([ QuizQuestionCreateManyInputSchema, QuizQuestionCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export default QuizQuestionCreateManyAndReturnArgsSchema;
