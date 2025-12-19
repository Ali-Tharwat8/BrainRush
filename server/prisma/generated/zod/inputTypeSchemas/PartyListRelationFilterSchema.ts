import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyWhereInputSchema } from './PartyWhereInputSchema';

export const PartyListRelationFilterSchema: z.ZodType<Prisma.PartyListRelationFilter> = z.strictObject({
  every: z.lazy(() => PartyWhereInputSchema).optional(),
  some: z.lazy(() => PartyWhereInputSchema).optional(),
  none: z.lazy(() => PartyWhereInputSchema).optional(),
});

export default PartyListRelationFilterSchema;
