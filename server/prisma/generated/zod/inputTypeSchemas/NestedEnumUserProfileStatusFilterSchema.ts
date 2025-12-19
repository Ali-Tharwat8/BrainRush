import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserProfileStatusSchema } from './UserProfileStatusSchema';

export const NestedEnumUserProfileStatusFilterSchema: z.ZodType<Prisma.NestedEnumUserProfileStatusFilter> = z.strictObject({
  equals: z.lazy(() => UserProfileStatusSchema).optional(),
  in: z.lazy(() => UserProfileStatusSchema).array().optional(),
  notIn: z.lazy(() => UserProfileStatusSchema).array().optional(),
  not: z.union([ z.lazy(() => UserProfileStatusSchema), z.lazy(() => NestedEnumUserProfileStatusFilterSchema) ]).optional(),
});

export default NestedEnumUserProfileStatusFilterSchema;
