import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AccessoryWhereInputSchema } from './AccessoryWhereInputSchema';

export const AccessoryNullableRelationFilterSchema: z.ZodType<Prisma.AccessoryNullableRelationFilter> = z.strictObject({
  is: z.lazy(() => AccessoryWhereInputSchema).optional().nullable(),
  isNot: z.lazy(() => AccessoryWhereInputSchema).optional().nullable(),
});

export default AccessoryNullableRelationFilterSchema;
