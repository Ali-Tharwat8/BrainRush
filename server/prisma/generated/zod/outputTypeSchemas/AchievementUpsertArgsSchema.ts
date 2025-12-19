import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { AchievementIncludeSchema } from '../inputTypeSchemas/AchievementIncludeSchema'
import { AchievementWhereUniqueInputSchema } from '../inputTypeSchemas/AchievementWhereUniqueInputSchema'
import { AchievementCreateInputSchema } from '../inputTypeSchemas/AchievementCreateInputSchema'
import { AchievementUncheckedCreateInputSchema } from '../inputTypeSchemas/AchievementUncheckedCreateInputSchema'
import { AchievementUpdateInputSchema } from '../inputTypeSchemas/AchievementUpdateInputSchema'
import { AchievementUncheckedUpdateInputSchema } from '../inputTypeSchemas/AchievementUncheckedUpdateInputSchema'
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"
import { UserFindManyArgsSchema } from "../outputTypeSchemas/UserFindManyArgsSchema"
import { AchievementCountOutputTypeArgsSchema } from "../outputTypeSchemas/AchievementCountOutputTypeArgsSchema"
// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const AchievementSelectSchema: z.ZodType<Prisma.AchievementSelect> = z.object({
  id: z.boolean().optional(),
  name: z.boolean().optional(),
  description: z.boolean().optional(),
  photoUrl: z.boolean().optional(),
  gameType: z.boolean().optional(),
  score: z.boolean().optional(),
  adderId: z.boolean().optional(),
  adder: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  owners: z.union([z.boolean(),z.lazy(() => UserFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => AchievementCountOutputTypeArgsSchema)]).optional(),
}).strict()

export const AchievementUpsertArgsSchema: z.ZodType<Prisma.AchievementUpsertArgs> = z.object({
  select: AchievementSelectSchema.optional(),
  include: z.lazy(() => AchievementIncludeSchema).optional(),
  where: AchievementWhereUniqueInputSchema, 
  create: z.union([ AchievementCreateInputSchema, AchievementUncheckedCreateInputSchema ]),
  update: z.union([ AchievementUpdateInputSchema, AchievementUncheckedUpdateInputSchema ]),
}).strict();

export default AchievementUpsertArgsSchema;
