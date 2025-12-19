import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { GameTypeSchema } from './GameTypeSchema';

export const NestedEnumGameTypeFilterSchema: z.ZodType<Prisma.NestedEnumGameTypeFilter> = z.strictObject({
  equals: z.lazy(() => GameTypeSchema).optional(),
  in: z.lazy(() => GameTypeSchema).array().optional(),
  notIn: z.lazy(() => GameTypeSchema).array().optional(),
  not: z.union([ z.lazy(() => GameTypeSchema), z.lazy(() => NestedEnumGameTypeFilterSchema) ]).optional(),
});

export default NestedEnumGameTypeFilterSchema;
