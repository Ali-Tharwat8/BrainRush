import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { AchievementWhereInputSchema } from '../inputTypeSchemas/AchievementWhereInputSchema'

export const AchievementDeleteManyArgsSchema: z.ZodType<Prisma.AchievementDeleteManyArgs> = z.object({
  where: AchievementWhereInputSchema.optional(), 
}).strict();

export default AchievementDeleteManyArgsSchema;
