import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AchievementWhereInputSchema } from './AchievementWhereInputSchema';
import { StringFilterSchema } from './StringFilterSchema';
import { EnumGameTypeFilterSchema } from './EnumGameTypeFilterSchema';
import { GameTypeSchema } from './GameTypeSchema';
import { IntFilterSchema } from './IntFilterSchema';
import { StringNullableFilterSchema } from './StringNullableFilterSchema';
import { UserNullableRelationFilterSchema } from './UserNullableRelationFilterSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserListRelationFilterSchema } from './UserListRelationFilterSchema';

export const AchievementWhereUniqueInputSchema: z.ZodType<Prisma.AchievementWhereUniqueInput> = z.union([
  z.object({
    id: z.string(),
    name: z.string(),
  }),
  z.object({
    id: z.string(),
  }),
  z.object({
    name: z.string(),
  }),
])
.and(z.strictObject({
  id: z.string().optional(),
  name: z.string().optional(),
  AND: z.union([ z.lazy(() => AchievementWhereInputSchema), z.lazy(() => AchievementWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => AchievementWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => AchievementWhereInputSchema), z.lazy(() => AchievementWhereInputSchema).array() ]).optional(),
  description: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  photoUrl: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  gameType: z.union([ z.lazy(() => EnumGameTypeFilterSchema), z.lazy(() => GameTypeSchema) ]).optional(),
  score: z.union([ z.lazy(() => IntFilterSchema), z.number().int() ]).optional(),
  adderId: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  adder: z.union([ z.lazy(() => UserNullableRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional().nullable(),
  owners: z.lazy(() => UserListRelationFilterSchema).optional(),
}));

export default AchievementWhereUniqueInputSchema;
