import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestStatusSchema } from './RequestStatusSchema';
import { UserCreateNestedOneWithoutReportsReceivedInputSchema } from './UserCreateNestedOneWithoutReportsReceivedInputSchema';
import { UserCreateNestedOneWithoutReportsFiledInputSchema } from './UserCreateNestedOneWithoutReportsFiledInputSchema';
import { NotificationCreateNestedManyWithoutRelatedReportInputSchema } from './NotificationCreateNestedManyWithoutRelatedReportInputSchema';

export const ReportCreateInputSchema: z.ZodType<Prisma.ReportCreateInput> = z.strictObject({
  id: z.string().optional(),
  status: z.lazy(() => RequestStatusSchema).optional(),
  content: z.string(),
  creationDate: z.coerce.date().optional(),
  reported: z.lazy(() => UserCreateNestedOneWithoutReportsReceivedInputSchema),
  reporter: z.lazy(() => UserCreateNestedOneWithoutReportsFiledInputSchema).optional(),
  notifications: z.lazy(() => NotificationCreateNestedManyWithoutRelatedReportInputSchema).optional(),
});

export default ReportCreateInputSchema;
