import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PublishStatusSchema } from './PublishStatusSchema';

export const NestedEnumPublishStatusFilterSchema: z.ZodType<Prisma.NestedEnumPublishStatusFilter> = z.strictObject({
  equals: z.lazy(() => PublishStatusSchema).optional(),
  in: z.lazy(() => PublishStatusSchema).array().optional(),
  notIn: z.lazy(() => PublishStatusSchema).array().optional(),
  not: z.union([ z.lazy(() => PublishStatusSchema), z.lazy(() => NestedEnumPublishStatusFilterSchema) ]).optional(),
});

export default NestedEnumPublishStatusFilterSchema;
