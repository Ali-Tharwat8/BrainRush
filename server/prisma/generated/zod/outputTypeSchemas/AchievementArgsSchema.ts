import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { AchievementSelectSchema } from '../inputTypeSchemas/AchievementSelectSchema';
import { AchievementIncludeSchema } from '../inputTypeSchemas/AchievementIncludeSchema';

export const AchievementArgsSchema: z.ZodType<Prisma.AchievementDefaultArgs> = z.object({
  select: z.lazy(() => AchievementSelectSchema).optional(),
  include: z.lazy(() => AchievementIncludeSchema).optional(),
}).strict();

export default AchievementArgsSchema;
