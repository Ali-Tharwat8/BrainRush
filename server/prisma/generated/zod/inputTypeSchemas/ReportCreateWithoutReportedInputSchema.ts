import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestStatusSchema } from './RequestStatusSchema';
import { UserCreateNestedOneWithoutReportsFiledInputSchema } from './UserCreateNestedOneWithoutReportsFiledInputSchema';
import { NotificationCreateNestedManyWithoutRelatedReportInputSchema } from './NotificationCreateNestedManyWithoutRelatedReportInputSchema';

export const ReportCreateWithoutReportedInputSchema: z.ZodType<Prisma.ReportCreateWithoutReportedInput> = z.strictObject({
  id: z.string().optional(),
  status: z.lazy(() => RequestStatusSchema).optional(),
  content: z.string(),
  creationDate: z.coerce.date().optional(),
  reporter: z.lazy(() => UserCreateNestedOneWithoutReportsFiledInputSchema).optional(),
  notifications: z.lazy(() => NotificationCreateNestedManyWithoutRelatedReportInputSchema).optional(),
});

export default ReportCreateWithoutReportedInputSchema;
