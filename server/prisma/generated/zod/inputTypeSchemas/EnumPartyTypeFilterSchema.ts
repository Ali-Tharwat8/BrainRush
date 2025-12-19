import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyTypeSchema } from './PartyTypeSchema';
import { NestedEnumPartyTypeFilterSchema } from './NestedEnumPartyTypeFilterSchema';

export const EnumPartyTypeFilterSchema: z.ZodType<Prisma.EnumPartyTypeFilter> = z.strictObject({
  equals: z.lazy(() => PartyTypeSchema).optional(),
  in: z.lazy(() => PartyTypeSchema).array().optional(),
  notIn: z.lazy(() => PartyTypeSchema).array().optional(),
  not: z.union([ z.lazy(() => PartyTypeSchema), z.lazy(() => NestedEnumPartyTypeFilterSchema) ]).optional(),
});

export default EnumPartyTypeFilterSchema;
