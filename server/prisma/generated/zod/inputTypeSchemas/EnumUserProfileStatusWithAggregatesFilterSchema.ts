import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserProfileStatusSchema } from './UserProfileStatusSchema';
import { NestedEnumUserProfileStatusWithAggregatesFilterSchema } from './NestedEnumUserProfileStatusWithAggregatesFilterSchema';
import { NestedIntFilterSchema } from './NestedIntFilterSchema';
import { NestedEnumUserProfileStatusFilterSchema } from './NestedEnumUserProfileStatusFilterSchema';

export const EnumUserProfileStatusWithAggregatesFilterSchema: z.ZodType<Prisma.EnumUserProfileStatusWithAggregatesFilter> = z.strictObject({
  equals: z.lazy(() => UserProfileStatusSchema).optional(),
  in: z.lazy(() => UserProfileStatusSchema).array().optional(),
  notIn: z.lazy(() => UserProfileStatusSchema).array().optional(),
  not: z.union([ z.lazy(() => UserProfileStatusSchema), z.lazy(() => NestedEnumUserProfileStatusWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedEnumUserProfileStatusFilterSchema).optional(),
  _max: z.lazy(() => NestedEnumUserProfileStatusFilterSchema).optional(),
});

export default EnumUserProfileStatusWithAggregatesFilterSchema;
