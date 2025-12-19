import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestWhereInputSchema } from './RequestWhereInputSchema';

export const RequestNullableRelationFilterSchema: z.ZodType<Prisma.RequestNullableRelationFilter> = z.strictObject({
  is: z.lazy(() => RequestWhereInputSchema).optional().nullable(),
  isNot: z.lazy(() => RequestWhereInputSchema).optional().nullable(),
});

export default RequestNullableRelationFilterSchema;
