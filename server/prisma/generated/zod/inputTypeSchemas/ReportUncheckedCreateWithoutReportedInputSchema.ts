import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestStatusSchema } from './RequestStatusSchema';
import { NotificationUncheckedCreateNestedManyWithoutRelatedReportInputSchema } from './NotificationUncheckedCreateNestedManyWithoutRelatedReportInputSchema';

export const ReportUncheckedCreateWithoutReportedInputSchema: z.ZodType<Prisma.ReportUncheckedCreateWithoutReportedInput> = z.strictObject({
  id: z.string().optional(),
  status: z.lazy(() => RequestStatusSchema).optional(),
  content: z.string(),
  creationDate: z.coerce.date().optional(),
  reporterId: z.string().optional().nullable(),
  notifications: z.lazy(() => NotificationUncheckedCreateNestedManyWithoutRelatedReportInputSchema).optional(),
});

export default ReportUncheckedCreateWithoutReportedInputSchema;
