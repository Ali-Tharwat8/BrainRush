import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { ReportCreateManyReportedInputSchema } from './ReportCreateManyReportedInputSchema';

export const ReportCreateManyReportedInputEnvelopeSchema: z.ZodType<Prisma.ReportCreateManyReportedInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => ReportCreateManyReportedInputSchema), z.lazy(() => ReportCreateManyReportedInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default ReportCreateManyReportedInputEnvelopeSchema;
