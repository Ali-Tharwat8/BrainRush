import type { Prisma } from '@prisma/client';

import { z } from 'zod';

export const QuizQuestionCreateWithoutPackInputSchema: z.ZodType<Prisma.QuizQuestionCreateWithoutPackInput> = z.strictObject({
  id: z.string().optional(),
  text: z.string().optional().nullable(),
  answer: z.string(),
  createdAt: z.coerce.date().optional(),
});

export default QuizQuestionCreateWithoutPackInputSchema;
