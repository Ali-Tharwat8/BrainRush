import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';
import { SortOrderInputSchema } from './SortOrderInputSchema';
import { QuizPackCountOrderByAggregateInputSchema } from './QuizPackCountOrderByAggregateInputSchema';
import { QuizPackAvgOrderByAggregateInputSchema } from './QuizPackAvgOrderByAggregateInputSchema';
import { QuizPackMaxOrderByAggregateInputSchema } from './QuizPackMaxOrderByAggregateInputSchema';
import { QuizPackMinOrderByAggregateInputSchema } from './QuizPackMinOrderByAggregateInputSchema';
import { QuizPackSumOrderByAggregateInputSchema } from './QuizPackSumOrderByAggregateInputSchema';

export const QuizPackOrderByWithAggregationInputSchema: z.ZodType<Prisma.QuizPackOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  coverUrl: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  publishStatus: z.lazy(() => SortOrderSchema).optional(),
  creationDate: z.lazy(() => SortOrderSchema).optional(),
  category: z.lazy(() => SortOrderSchema).optional(),
  playCount: z.lazy(() => SortOrderSchema).optional(),
  adderId: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  _count: z.lazy(() => QuizPackCountOrderByAggregateInputSchema).optional(),
  _avg: z.lazy(() => QuizPackAvgOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => QuizPackMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => QuizPackMinOrderByAggregateInputSchema).optional(),
  _sum: z.lazy(() => QuizPackSumOrderByAggregateInputSchema).optional(),
});

export default QuizPackOrderByWithAggregationInputSchema;
