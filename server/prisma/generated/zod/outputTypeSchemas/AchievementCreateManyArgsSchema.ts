import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { AchievementCreateManyInputSchema } from '../inputTypeSchemas/AchievementCreateManyInputSchema'

export const AchievementCreateManyArgsSchema: z.ZodType<Prisma.AchievementCreateManyArgs> = z.object({
  data: z.union([ AchievementCreateManyInputSchema, AchievementCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export default AchievementCreateManyArgsSchema;
