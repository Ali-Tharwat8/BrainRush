import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestStatusSchema } from './RequestStatusSchema';

export const ReportCreateManyReportedInputSchema: z.ZodType<Prisma.ReportCreateManyReportedInput> = z.strictObject({
  id: z.string().optional(),
  status: z.lazy(() => RequestStatusSchema).optional(),
  content: z.string(),
  creationDate: z.coerce.date().optional(),
  reporterId: z.string().optional().nullable(),
});

export default ReportCreateManyReportedInputSchema;
