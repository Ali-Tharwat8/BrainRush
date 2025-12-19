import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"
import { UserFindManyArgsSchema } from "../outputTypeSchemas/UserFindManyArgsSchema"
import { AchievementCountOutputTypeArgsSchema } from "../outputTypeSchemas/AchievementCountOutputTypeArgsSchema"

export const AchievementIncludeSchema: z.ZodType<Prisma.AchievementInclude> = z.object({
  adder: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  owners: z.union([z.boolean(),z.lazy(() => UserFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => AchievementCountOutputTypeArgsSchema)]).optional(),
}).strict();

export default AchievementIncludeSchema;
