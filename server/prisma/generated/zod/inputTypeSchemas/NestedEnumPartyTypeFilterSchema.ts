import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyTypeSchema } from './PartyTypeSchema';

export const NestedEnumPartyTypeFilterSchema: z.ZodType<Prisma.NestedEnumPartyTypeFilter> = z.strictObject({
  equals: z.lazy(() => PartyTypeSchema).optional(),
  in: z.lazy(() => PartyTypeSchema).array().optional(),
  notIn: z.lazy(() => PartyTypeSchema).array().optional(),
  not: z.union([ z.lazy(() => PartyTypeSchema), z.lazy(() => NestedEnumPartyTypeFilterSchema) ]).optional(),
});

export default NestedEnumPartyTypeFilterSchema;
