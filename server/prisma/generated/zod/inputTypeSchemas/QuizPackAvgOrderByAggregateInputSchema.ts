import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const QuizPackAvgOrderByAggregateInputSchema: z.ZodType<Prisma.QuizPackAvgOrderByAggregateInput> = z.strictObject({
  playCount: z.lazy(() => SortOrderSchema).optional(),
});

export default QuizPackAvgOrderByAggregateInputSchema;
