import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestStatusSchema } from './RequestStatusSchema';

export const ReportCreateManyReporterInputSchema: z.ZodType<Prisma.ReportCreateManyReporterInput> = z.strictObject({
  id: z.string().optional(),
  status: z.lazy(() => RequestStatusSchema).optional(),
  content: z.string(),
  creationDate: z.coerce.date().optional(),
  reportedId: z.string(),
});

export default ReportCreateManyReporterInputSchema;
