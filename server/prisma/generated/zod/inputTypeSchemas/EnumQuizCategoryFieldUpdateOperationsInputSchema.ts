import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizCategorySchema } from './QuizCategorySchema';

export const EnumQuizCategoryFieldUpdateOperationsInputSchema: z.ZodType<Prisma.EnumQuizCategoryFieldUpdateOperationsInput> = z.strictObject({
  set: z.lazy(() => QuizCategorySchema).optional(),
});

export default EnumQuizCategoryFieldUpdateOperationsInputSchema;
