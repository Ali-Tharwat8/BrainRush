import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyStatusSchema } from './PartyStatusSchema';
import { NestedEnumPartyStatusWithAggregatesFilterSchema } from './NestedEnumPartyStatusWithAggregatesFilterSchema';
import { NestedIntFilterSchema } from './NestedIntFilterSchema';
import { NestedEnumPartyStatusFilterSchema } from './NestedEnumPartyStatusFilterSchema';

export const EnumPartyStatusWithAggregatesFilterSchema: z.ZodType<Prisma.EnumPartyStatusWithAggregatesFilter> = z.strictObject({
  equals: z.lazy(() => PartyStatusSchema).optional(),
  in: z.lazy(() => PartyStatusSchema).array().optional(),
  notIn: z.lazy(() => PartyStatusSchema).array().optional(),
  not: z.union([ z.lazy(() => PartyStatusSchema), z.lazy(() => NestedEnumPartyStatusWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedEnumPartyStatusFilterSchema).optional(),
  _max: z.lazy(() => NestedEnumPartyStatusFilterSchema).optional(),
});

export default EnumPartyStatusWithAggregatesFilterSchema;
