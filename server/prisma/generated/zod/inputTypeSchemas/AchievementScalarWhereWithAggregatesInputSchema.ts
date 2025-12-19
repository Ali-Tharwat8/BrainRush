import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringWithAggregatesFilterSchema } from './StringWithAggregatesFilterSchema';
import { EnumGameTypeWithAggregatesFilterSchema } from './EnumGameTypeWithAggregatesFilterSchema';
import { GameTypeSchema } from './GameTypeSchema';
import { IntWithAggregatesFilterSchema } from './IntWithAggregatesFilterSchema';
import { StringNullableWithAggregatesFilterSchema } from './StringNullableWithAggregatesFilterSchema';

export const AchievementScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.AchievementScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => AchievementScalarWhereWithAggregatesInputSchema), z.lazy(() => AchievementScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => AchievementScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => AchievementScalarWhereWithAggregatesInputSchema), z.lazy(() => AchievementScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  name: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  description: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  photoUrl: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  gameType: z.union([ z.lazy(() => EnumGameTypeWithAggregatesFilterSchema), z.lazy(() => GameTypeSchema) ]).optional(),
  score: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  adderId: z.union([ z.lazy(() => StringNullableWithAggregatesFilterSchema), z.string() ]).optional().nullable(),
});

export default AchievementScalarWhereWithAggregatesInputSchema;
