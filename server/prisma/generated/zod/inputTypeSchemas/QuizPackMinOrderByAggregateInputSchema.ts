import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const QuizPackMinOrderByAggregateInputSchema: z.ZodType<Prisma.QuizPackMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  coverUrl: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  publishStatus: z.lazy(() => SortOrderSchema).optional(),
  creationDate: z.lazy(() => SortOrderSchema).optional(),
  category: z.lazy(() => SortOrderSchema).optional(),
  playCount: z.lazy(() => SortOrderSchema).optional(),
  adderId: z.lazy(() => SortOrderSchema).optional(),
});

export default QuizPackMinOrderByAggregateInputSchema;
