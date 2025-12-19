import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';
import { SortOrderInputSchema } from './SortOrderInputSchema';
import { WordCountOrderByAggregateInputSchema } from './WordCountOrderByAggregateInputSchema';
import { WordMaxOrderByAggregateInputSchema } from './WordMaxOrderByAggregateInputSchema';
import { WordMinOrderByAggregateInputSchema } from './WordMinOrderByAggregateInputSchema';

export const WordOrderByWithAggregationInputSchema: z.ZodType<Prisma.WordOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  text: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  addedById: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  _count: z.lazy(() => WordCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => WordMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => WordMinOrderByAggregateInputSchema).optional(),
});

export default WordOrderByWithAggregationInputSchema;
