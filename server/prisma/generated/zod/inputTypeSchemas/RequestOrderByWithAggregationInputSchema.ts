import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';
import { RequestCountOrderByAggregateInputSchema } from './RequestCountOrderByAggregateInputSchema';
import { RequestMaxOrderByAggregateInputSchema } from './RequestMaxOrderByAggregateInputSchema';
import { RequestMinOrderByAggregateInputSchema } from './RequestMinOrderByAggregateInputSchema';

export const RequestOrderByWithAggregationInputSchema: z.ZodType<Prisma.RequestOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  creationDate: z.lazy(() => SortOrderSchema).optional(),
  quizPackId: z.lazy(() => SortOrderSchema).optional(),
  senderId: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => RequestCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => RequestMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => RequestMinOrderByAggregateInputSchema).optional(),
});

export default RequestOrderByWithAggregationInputSchema;
