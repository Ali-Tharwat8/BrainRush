import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';
import { SortOrderInputSchema } from './SortOrderInputSchema';
import { UserProfileCountOrderByAggregateInputSchema } from './UserProfileCountOrderByAggregateInputSchema';
import { UserProfileAvgOrderByAggregateInputSchema } from './UserProfileAvgOrderByAggregateInputSchema';
import { UserProfileMaxOrderByAggregateInputSchema } from './UserProfileMaxOrderByAggregateInputSchema';
import { UserProfileMinOrderByAggregateInputSchema } from './UserProfileMinOrderByAggregateInputSchema';
import { UserProfileSumOrderByAggregateInputSchema } from './UserProfileSumOrderByAggregateInputSchema';

export const UserProfileOrderByWithAggregationInputSchema: z.ZodType<Prisma.UserProfileOrderByWithAggregationInput> = z.strictObject({
  userId: z.lazy(() => SortOrderSchema).optional(),
  hungScore: z.lazy(() => SortOrderSchema).optional(),
  questionScore: z.lazy(() => SortOrderSchema).optional(),
  displayName: z.lazy(() => SortOrderSchema).optional(),
  avatarUrl: z.lazy(() => SortOrderSchema).optional(),
  bio: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  lastSeenAt: z.lazy(() => SortOrderSchema).optional(),
  coins: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => UserProfileCountOrderByAggregateInputSchema).optional(),
  _avg: z.lazy(() => UserProfileAvgOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => UserProfileMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => UserProfileMinOrderByAggregateInputSchema).optional(),
  _sum: z.lazy(() => UserProfileSumOrderByAggregateInputSchema).optional(),
});

export default UserProfileOrderByWithAggregationInputSchema;
