import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { AchievementUpdateManyMutationInputSchema } from '../inputTypeSchemas/AchievementUpdateManyMutationInputSchema'
import { AchievementUncheckedUpdateManyInputSchema } from '../inputTypeSchemas/AchievementUncheckedUpdateManyInputSchema'
import { AchievementWhereInputSchema } from '../inputTypeSchemas/AchievementWhereInputSchema'

export const AchievementUpdateManyArgsSchema: z.ZodType<Prisma.AchievementUpdateManyArgs> = z.object({
  data: z.union([ AchievementUpdateManyMutationInputSchema, AchievementUncheckedUpdateManyInputSchema ]),
  where: AchievementWhereInputSchema.optional(), 
}).strict();

export default AchievementUpdateManyArgsSchema;
