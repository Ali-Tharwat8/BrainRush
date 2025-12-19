import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { GameTypeSchema } from './GameTypeSchema';
import { NestedEnumGameTypeWithAggregatesFilterSchema } from './NestedEnumGameTypeWithAggregatesFilterSchema';
import { NestedIntFilterSchema } from './NestedIntFilterSchema';
import { NestedEnumGameTypeFilterSchema } from './NestedEnumGameTypeFilterSchema';

export const EnumGameTypeWithAggregatesFilterSchema: z.ZodType<Prisma.EnumGameTypeWithAggregatesFilter> = z.strictObject({
  equals: z.lazy(() => GameTypeSchema).optional(),
  in: z.lazy(() => GameTypeSchema).array().optional(),
  notIn: z.lazy(() => GameTypeSchema).array().optional(),
  not: z.union([ z.lazy(() => GameTypeSchema), z.lazy(() => NestedEnumGameTypeWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedEnumGameTypeFilterSchema).optional(),
  _max: z.lazy(() => NestedEnumGameTypeFilterSchema).optional(),
});

export default EnumGameTypeWithAggregatesFilterSchema;
