import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { AchievementWhereInputSchema } from '../inputTypeSchemas/AchievementWhereInputSchema'
import { AchievementOrderByWithRelationInputSchema } from '../inputTypeSchemas/AchievementOrderByWithRelationInputSchema'
import { AchievementWhereUniqueInputSchema } from '../inputTypeSchemas/AchievementWhereUniqueInputSchema'

export const AchievementAggregateArgsSchema: z.ZodType<Prisma.AchievementAggregateArgs> = z.object({
  where: AchievementWhereInputSchema.optional(), 
  orderBy: z.union([ AchievementOrderByWithRelationInputSchema.array(), AchievementOrderByWithRelationInputSchema ]).optional(),
  cursor: AchievementWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export default AchievementAggregateArgsSchema;
