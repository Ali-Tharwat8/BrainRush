import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const AchievementAvgOrderByAggregateInputSchema: z.ZodType<Prisma.AchievementAvgOrderByAggregateInput> = z.strictObject({
  score: z.lazy(() => SortOrderSchema).optional(),
});

export default AchievementAvgOrderByAggregateInputSchema;
