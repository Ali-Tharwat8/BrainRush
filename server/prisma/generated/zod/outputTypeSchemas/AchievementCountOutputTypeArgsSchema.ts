import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { AchievementCountOutputTypeSelectSchema } from './AchievementCountOutputTypeSelectSchema';

export const AchievementCountOutputTypeArgsSchema: z.ZodType<Prisma.AchievementCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => AchievementCountOutputTypeSelectSchema).nullish(),
}).strict();

export default AchievementCountOutputTypeSelectSchema;
