import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestStatusSchema } from './RequestStatusSchema';
import { NotificationUncheckedCreateNestedManyWithoutRelatedReportInputSchema } from './NotificationUncheckedCreateNestedManyWithoutRelatedReportInputSchema';

export const ReportUncheckedCreateWithoutReporterInputSchema: z.ZodType<Prisma.ReportUncheckedCreateWithoutReporterInput> = z.strictObject({
  id: z.string().optional(),
  status: z.lazy(() => RequestStatusSchema).optional(),
  content: z.string(),
  creationDate: z.coerce.date().optional(),
  reportedId: z.string(),
  notifications: z.lazy(() => NotificationUncheckedCreateNestedManyWithoutRelatedReportInputSchema).optional(),
});

export default ReportUncheckedCreateWithoutReporterInputSchema;
