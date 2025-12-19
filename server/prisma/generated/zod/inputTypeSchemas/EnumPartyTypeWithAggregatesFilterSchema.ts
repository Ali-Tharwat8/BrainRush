import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyTypeSchema } from './PartyTypeSchema';
import { NestedEnumPartyTypeWithAggregatesFilterSchema } from './NestedEnumPartyTypeWithAggregatesFilterSchema';
import { NestedIntFilterSchema } from './NestedIntFilterSchema';
import { NestedEnumPartyTypeFilterSchema } from './NestedEnumPartyTypeFilterSchema';

export const EnumPartyTypeWithAggregatesFilterSchema: z.ZodType<Prisma.EnumPartyTypeWithAggregatesFilter> = z.strictObject({
  equals: z.lazy(() => PartyTypeSchema).optional(),
  in: z.lazy(() => PartyTypeSchema).array().optional(),
  notIn: z.lazy(() => PartyTypeSchema).array().optional(),
  not: z.union([ z.lazy(() => PartyTypeSchema), z.lazy(() => NestedEnumPartyTypeWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedEnumPartyTypeFilterSchema).optional(),
  _max: z.lazy(() => NestedEnumPartyTypeFilterSchema).optional(),
});

export default EnumPartyTypeWithAggregatesFilterSchema;
