import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestStatusSchema } from './RequestStatusSchema';
import { NotificationUncheckedCreateNestedManyWithoutRelatedReportInputSchema } from './NotificationUncheckedCreateNestedManyWithoutRelatedReportInputSchema';

export const ReportUncheckedCreateInputSchema: z.ZodType<Prisma.ReportUncheckedCreateInput> = z.strictObject({
  id: z.string().optional(),
  status: z.lazy(() => RequestStatusSchema).optional(),
  content: z.string(),
  creationDate: z.coerce.date().optional(),
  reportedId: z.string(),
  reporterId: z.string().optional().nullable(),
  notifications: z.lazy(() => NotificationUncheckedCreateNestedManyWithoutRelatedReportInputSchema).optional(),
});

export default ReportUncheckedCreateInputSchema;
