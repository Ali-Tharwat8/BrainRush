import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyStatusSchema } from './PartyStatusSchema';

export const NestedEnumPartyStatusFilterSchema: z.ZodType<Prisma.NestedEnumPartyStatusFilter> = z.strictObject({
  equals: z.lazy(() => PartyStatusSchema).optional(),
  in: z.lazy(() => PartyStatusSchema).array().optional(),
  notIn: z.lazy(() => PartyStatusSchema).array().optional(),
  not: z.union([ z.lazy(() => PartyStatusSchema), z.lazy(() => NestedEnumPartyStatusFilterSchema) ]).optional(),
});

export default NestedEnumPartyStatusFilterSchema;
