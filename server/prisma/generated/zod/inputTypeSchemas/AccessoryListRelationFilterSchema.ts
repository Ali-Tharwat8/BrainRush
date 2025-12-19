import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AccessoryWhereInputSchema } from './AccessoryWhereInputSchema';

export const AccessoryListRelationFilterSchema: z.ZodType<Prisma.AccessoryListRelationFilter> = z.strictObject({
  every: z.lazy(() => AccessoryWhereInputSchema).optional(),
  some: z.lazy(() => AccessoryWhereInputSchema).optional(),
  none: z.lazy(() => AccessoryWhereInputSchema).optional(),
});

export default AccessoryListRelationFilterSchema;
