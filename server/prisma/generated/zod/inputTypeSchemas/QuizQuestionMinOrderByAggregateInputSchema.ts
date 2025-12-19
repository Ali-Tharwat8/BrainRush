import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const QuizQuestionMinOrderByAggregateInputSchema: z.ZodType<Prisma.QuizQuestionMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  text: z.lazy(() => SortOrderSchema).optional(),
  answer: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  packId: z.lazy(() => SortOrderSchema).optional(),
});

export default QuizQuestionMinOrderByAggregateInputSchema;
