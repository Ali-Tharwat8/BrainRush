import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFilterSchema } from './StringFilterSchema';
import { EnumGameTypeFilterSchema } from './EnumGameTypeFilterSchema';
import { GameTypeSchema } from './GameTypeSchema';
import { IntFilterSchema } from './IntFilterSchema';
import { StringNullableFilterSchema } from './StringNullableFilterSchema';

export const AchievementScalarWhereInputSchema: z.ZodType<Prisma.AchievementScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => AchievementScalarWhereInputSchema), z.lazy(() => AchievementScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => AchievementScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => AchievementScalarWhereInputSchema), z.lazy(() => AchievementScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  name: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  description: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  photoUrl: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  gameType: z.union([ z.lazy(() => EnumGameTypeFilterSchema), z.lazy(() => GameTypeSchema) ]).optional(),
  score: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  adderId: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
});

export default AchievementScalarWhereInputSchema;
