import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestStatusSchema } from './RequestStatusSchema';
import { UserCreateNestedOneWithoutReportsReceivedInputSchema } from './UserCreateNestedOneWithoutReportsReceivedInputSchema';
import { NotificationCreateNestedManyWithoutRelatedReportInputSchema } from './NotificationCreateNestedManyWithoutRelatedReportInputSchema';

export const ReportCreateWithoutReporterInputSchema: z.ZodType<Prisma.ReportCreateWithoutReporterInput> = z.strictObject({
  id: z.string().optional(),
  status: z.lazy(() => RequestStatusSchema).optional(),
  content: z.string(),
  creationDate: z.coerce.date().optional(),
  reported: z.lazy(() => UserCreateNestedOneWithoutReportsReceivedInputSchema),
  notifications: z.lazy(() => NotificationCreateNestedManyWithoutRelatedReportInputSchema).optional(),
});

export default ReportCreateWithoutReporterInputSchema;
