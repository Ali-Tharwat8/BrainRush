import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"
import { UserFindManyArgsSchema } from "../outputTypeSchemas/UserFindManyArgsSchema"
import { AchievementCountOutputTypeArgsSchema } from "../outputTypeSchemas/AchievementCountOutputTypeArgsSchema"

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

export default AchievementSelectSchema;
