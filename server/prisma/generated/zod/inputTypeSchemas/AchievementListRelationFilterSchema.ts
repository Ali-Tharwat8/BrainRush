import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AchievementWhereInputSchema } from './AchievementWhereInputSchema';

export const AchievementListRelationFilterSchema: z.ZodType<Prisma.AchievementListRelationFilter> = z.strictObject({
  every: z.lazy(() => AchievementWhereInputSchema).optional(),
  some: z.lazy(() => AchievementWhereInputSchema).optional(),
  none: z.lazy(() => AchievementWhereInputSchema).optional(),
});

export default AchievementListRelationFilterSchema;
