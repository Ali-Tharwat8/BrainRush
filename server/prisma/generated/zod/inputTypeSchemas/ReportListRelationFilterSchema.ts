import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { ReportWhereInputSchema } from './ReportWhereInputSchema';

export const ReportListRelationFilterSchema: z.ZodType<Prisma.ReportListRelationFilter> = z.strictObject({
  every: z.lazy(() => ReportWhereInputSchema).optional(),
  some: z.lazy(() => ReportWhereInputSchema).optional(),
  none: z.lazy(() => ReportWhereInputSchema).optional(),
});

export default ReportListRelationFilterSchema;
