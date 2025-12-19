import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PublishStatusSchema } from './PublishStatusSchema';
import { NestedEnumPublishStatusFilterSchema } from './NestedEnumPublishStatusFilterSchema';

export const EnumPublishStatusFilterSchema: z.ZodType<Prisma.EnumPublishStatusFilter> = z.strictObject({
  equals: z.lazy(() => PublishStatusSchema).optional(),
  in: z.lazy(() => PublishStatusSchema).array().optional(),
  notIn: z.lazy(() => PublishStatusSchema).array().optional(),
  not: z.union([ z.lazy(() => PublishStatusSchema), z.lazy(() => NestedEnumPublishStatusFilterSchema) ]).optional(),
});

export default EnumPublishStatusFilterSchema;
