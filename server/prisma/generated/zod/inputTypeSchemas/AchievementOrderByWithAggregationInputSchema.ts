import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';
import { SortOrderInputSchema } from './SortOrderInputSchema';
import { AchievementCountOrderByAggregateInputSchema } from './AchievementCountOrderByAggregateInputSchema';
import { AchievementAvgOrderByAggregateInputSchema } from './AchievementAvgOrderByAggregateInputSchema';
import { AchievementMaxOrderByAggregateInputSchema } from './AchievementMaxOrderByAggregateInputSchema';
import { AchievementMinOrderByAggregateInputSchema } from './AchievementMinOrderByAggregateInputSchema';
import { AchievementSumOrderByAggregateInputSchema } from './AchievementSumOrderByAggregateInputSchema';

export const AchievementOrderByWithAggregationInputSchema: z.ZodType<Prisma.AchievementOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  photoUrl: z.lazy(() => SortOrderSchema).optional(),
  gameType: z.lazy(() => SortOrderSchema).optional(),
  score: z.lazy(() => SortOrderSchema).optional(),
  adderId: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  _count: z.lazy(() => AchievementCountOrderByAggregateInputSchema).optional(),
  _avg: z.lazy(() => AchievementAvgOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => AchievementMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => AchievementMinOrderByAggregateInputSchema).optional(),
  _sum: z.lazy(() => AchievementSumOrderByAggregateInputSchema).optional(),
});

export default AchievementOrderByWithAggregationInputSchema;
