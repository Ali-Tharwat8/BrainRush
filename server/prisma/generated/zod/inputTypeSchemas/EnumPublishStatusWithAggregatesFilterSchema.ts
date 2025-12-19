import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PublishStatusSchema } from './PublishStatusSchema';
import { NestedEnumPublishStatusWithAggregatesFilterSchema } from './NestedEnumPublishStatusWithAggregatesFilterSchema';
import { NestedIntFilterSchema } from './NestedIntFilterSchema';
import { NestedEnumPublishStatusFilterSchema } from './NestedEnumPublishStatusFilterSchema';

export const EnumPublishStatusWithAggregatesFilterSchema: z.ZodType<Prisma.EnumPublishStatusWithAggregatesFilter> = z.strictObject({
  equals: z.lazy(() => PublishStatusSchema).optional(),
  in: z.lazy(() => PublishStatusSchema).array().optional(),
  notIn: z.lazy(() => PublishStatusSchema).array().optional(),
  not: z.union([ z.lazy(() => PublishStatusSchema), z.lazy(() => NestedEnumPublishStatusWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedEnumPublishStatusFilterSchema).optional(),
  _max: z.lazy(() => NestedEnumPublishStatusFilterSchema).optional(),
});

export default EnumPublishStatusWithAggregatesFilterSchema;
