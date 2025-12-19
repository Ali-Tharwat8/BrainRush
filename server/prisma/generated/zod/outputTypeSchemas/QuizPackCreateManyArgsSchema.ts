import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizPackCreateManyInputSchema } from '../inputTypeSchemas/QuizPackCreateManyInputSchema'

export const QuizPackCreateManyArgsSchema: z.ZodType<Prisma.QuizPackCreateManyArgs> = z.object({
  data: z.union([ QuizPackCreateManyInputSchema, QuizPackCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export default QuizPackCreateManyArgsSchema;
