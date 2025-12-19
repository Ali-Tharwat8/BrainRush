import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';
import { PrivateMessageCountOrderByAggregateInputSchema } from './PrivateMessageCountOrderByAggregateInputSchema';
import { PrivateMessageMaxOrderByAggregateInputSchema } from './PrivateMessageMaxOrderByAggregateInputSchema';
import { PrivateMessageMinOrderByAggregateInputSchema } from './PrivateMessageMinOrderByAggregateInputSchema';

export const PrivateMessageOrderByWithAggregationInputSchema: z.ZodType<Prisma.PrivateMessageOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  content: z.lazy(() => SortOrderSchema).optional(),
  creationDate: z.lazy(() => SortOrderSchema).optional(),
  senderId: z.lazy(() => SortOrderSchema).optional(),
  receiverId: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => PrivateMessageCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => PrivateMessageMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => PrivateMessageMinOrderByAggregateInputSchema).optional(),
});

export default PrivateMessageOrderByWithAggregationInputSchema;
