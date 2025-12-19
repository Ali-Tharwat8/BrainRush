import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';
import { SortOrderInputSchema } from './SortOrderInputSchema';
import { QuizQuestionCountOrderByAggregateInputSchema } from './QuizQuestionCountOrderByAggregateInputSchema';
import { QuizQuestionMaxOrderByAggregateInputSchema } from './QuizQuestionMaxOrderByAggregateInputSchema';
import { QuizQuestionMinOrderByAggregateInputSchema } from './QuizQuestionMinOrderByAggregateInputSchema';

export const QuizQuestionOrderByWithAggregationInputSchema: z.ZodType<Prisma.QuizQuestionOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  text: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  answer: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  packId: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => QuizQuestionCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => QuizQuestionMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => QuizQuestionMinOrderByAggregateInputSchema).optional(),
});

export default QuizQuestionOrderByWithAggregationInputSchema;
