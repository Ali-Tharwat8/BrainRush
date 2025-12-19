import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { AchievementWhereInputSchema } from '../inputTypeSchemas/AchievementWhereInputSchema'
import { AchievementOrderByWithAggregationInputSchema } from '../inputTypeSchemas/AchievementOrderByWithAggregationInputSchema'
import { AchievementScalarFieldEnumSchema } from '../inputTypeSchemas/AchievementScalarFieldEnumSchema'
import { AchievementScalarWhereWithAggregatesInputSchema } from '../inputTypeSchemas/AchievementScalarWhereWithAggregatesInputSchema'

export const AchievementGroupByArgsSchema: z.ZodType<Prisma.AchievementGroupByArgs> = z.object({
  where: AchievementWhereInputSchema.optional(), 
  orderBy: z.union([ AchievementOrderByWithAggregationInputSchema.array(), AchievementOrderByWithAggregationInputSchema ]).optional(),
  by: AchievementScalarFieldEnumSchema.array(), 
  having: AchievementScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export default AchievementGroupByArgsSchema;
