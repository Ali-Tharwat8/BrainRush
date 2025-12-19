import { z } from 'zod';
import type { Prisma } from '@prisma/client';

export const AchievementCountOutputTypeSelectSchema: z.ZodType<Prisma.AchievementCountOutputTypeSelect> = z.object({
  owners: z.boolean().optional(),
}).strict();

export default AchievementCountOutputTypeSelectSchema;
