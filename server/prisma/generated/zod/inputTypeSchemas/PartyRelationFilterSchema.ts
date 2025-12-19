import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyWhereInputSchema } from './PartyWhereInputSchema';

export const PartyRelationFilterSchema: z.ZodType<Prisma.PartyRelationFilter> = z.strictObject({
  is: z.lazy(() => PartyWhereInputSchema).optional(),
  isNot: z.lazy(() => PartyWhereInputSchema).optional(),
});

export default PartyRelationFilterSchema;
