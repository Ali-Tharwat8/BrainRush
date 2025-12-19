import { z } from 'zod';
import type { Prisma } from '@prisma/client';

export const QuizPackCountOutputTypeSelectSchema: z.ZodType<Prisma.QuizPackCountOutputTypeSelect> = z.object({
  questions: z.boolean().optional(),
  parties: z.boolean().optional(),
}).strict();

export default QuizPackCountOutputTypeSelectSchema;
