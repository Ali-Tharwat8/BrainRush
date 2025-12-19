import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizPackCountOutputTypeSelectSchema } from './QuizPackCountOutputTypeSelectSchema';

export const QuizPackCountOutputTypeArgsSchema: z.ZodType<Prisma.QuizPackCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => QuizPackCountOutputTypeSelectSchema).nullish(),
}).strict();

export default QuizPackCountOutputTypeSelectSchema;
