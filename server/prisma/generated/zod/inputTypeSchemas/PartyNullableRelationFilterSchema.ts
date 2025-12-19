import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyWhereInputSchema } from './PartyWhereInputSchema';

export const PartyNullableRelationFilterSchema: z.ZodType<Prisma.PartyNullableRelationFilter> = z.strictObject({
  is: z.lazy(() => PartyWhereInputSchema).optional().nullable(),
  isNot: z.lazy(() => PartyWhereInputSchema).optional().nullable(),
});

export default PartyNullableRelationFilterSchema;
