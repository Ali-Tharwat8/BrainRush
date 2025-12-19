import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserProfileStatusSchema } from './UserProfileStatusSchema';
import { NestedEnumUserProfileStatusFilterSchema } from './NestedEnumUserProfileStatusFilterSchema';

export const EnumUserProfileStatusFilterSchema: z.ZodType<Prisma.EnumUserProfileStatusFilter> = z.strictObject({
  equals: z.lazy(() => UserProfileStatusSchema).optional(),
  in: z.lazy(() => UserProfileStatusSchema).array().optional(),
  notIn: z.lazy(() => UserProfileStatusSchema).array().optional(),
  not: z.union([ z.lazy(() => UserProfileStatusSchema), z.lazy(() => NestedEnumUserProfileStatusFilterSchema) ]).optional(),
});

export default EnumUserProfileStatusFilterSchema;
