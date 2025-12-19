import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';
import { SortOrderInputSchema } from './SortOrderInputSchema';
import { ReportCountOrderByAggregateInputSchema } from './ReportCountOrderByAggregateInputSchema';
import { ReportMaxOrderByAggregateInputSchema } from './ReportMaxOrderByAggregateInputSchema';
import { ReportMinOrderByAggregateInputSchema } from './ReportMinOrderByAggregateInputSchema';

export const ReportOrderByWithAggregationInputSchema: z.ZodType<Prisma.ReportOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  content: z.lazy(() => SortOrderSchema).optional(),
  creationDate: z.lazy(() => SortOrderSchema).optional(),
  reportedId: z.lazy(() => SortOrderSchema).optional(),
  reporterId: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  _count: z.lazy(() => ReportCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => ReportMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => ReportMinOrderByAggregateInputSchema).optional(),
});

export default ReportOrderByWithAggregationInputSchema;
