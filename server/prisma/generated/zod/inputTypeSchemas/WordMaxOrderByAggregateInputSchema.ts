import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const WordMaxOrderByAggregateInputSchema: z.ZodType<Prisma.WordMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  text: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  addedById: z.lazy(() => SortOrderSchema).optional(),
});

export default WordMaxOrderByAggregateInputSchema;
