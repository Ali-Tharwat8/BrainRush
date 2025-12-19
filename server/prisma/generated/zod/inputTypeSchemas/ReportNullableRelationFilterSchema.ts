import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { ReportWhereInputSchema } from './ReportWhereInputSchema';

export const ReportNullableRelationFilterSchema: z.ZodType<Prisma.ReportNullableRelationFilter> = z.strictObject({
  is: z.lazy(() => ReportWhereInputSchema).optional().nullable(),
  isNot: z.lazy(() => ReportWhereInputSchema).optional().nullable(),
});

export default ReportNullableRelationFilterSchema;
