import type { Prisma } from '@prisma/client';

import { z } from 'zod';

export const QuizQuestionUncheckedCreateInputSchema: z.ZodType<Prisma.QuizQuestionUncheckedCreateInput> = z.strictObject({
  id: z.string().optional(),
  text: z.string().optional().nullable(),
  answer: z.string(),
  createdAt: z.coerce.date().optional(),
  packId: z.string(),
});

export default QuizQuestionUncheckedCreateInputSchema;
