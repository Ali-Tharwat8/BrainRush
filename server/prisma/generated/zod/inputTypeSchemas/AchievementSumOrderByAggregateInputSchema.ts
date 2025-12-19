import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const AchievementSumOrderByAggregateInputSchema: z.ZodType<Prisma.AchievementSumOrderByAggregateInput> = z.strictObject({
  score: z.lazy(() => SortOrderSchema).optional(),
});

export default AchievementSumOrderByAggregateInputSchema;
