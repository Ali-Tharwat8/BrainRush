import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const AchievementOrderByRelationAggregateInputSchema: z.ZodType<Prisma.AchievementOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export default AchievementOrderByRelationAggregateInputSchema;
