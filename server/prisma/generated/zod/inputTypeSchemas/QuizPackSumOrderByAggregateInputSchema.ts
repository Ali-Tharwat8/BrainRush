import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const QuizPackSumOrderByAggregateInputSchema: z.ZodType<Prisma.QuizPackSumOrderByAggregateInput> = z.strictObject({
  playCount: z.lazy(() => SortOrderSchema).optional(),
});

export default QuizPackSumOrderByAggregateInputSchema;
