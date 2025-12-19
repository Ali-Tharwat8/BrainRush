import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFieldUpdateOperationsInputSchema } from './StringFieldUpdateOperationsInputSchema';
import { RequestStatusSchema } from './RequestStatusSchema';
import { EnumRequestStatusFieldUpdateOperationsInputSchema } from './EnumRequestStatusFieldUpdateOperationsInputSchema';
import { DateTimeFieldUpdateOperationsInputSchema } from './DateTimeFieldUpdateOperationsInputSchema';
import { UserUpdateOneWithoutReportsFiledNestedInputSchema } from './UserUpdateOneWithoutReportsFiledNestedInputSchema';
import { NotificationUpdateManyWithoutRelatedReportNestedInputSchema } from './NotificationUpdateManyWithoutRelatedReportNestedInputSchema';

export const ReportUpdateWithoutReportedInputSchema: z.ZodType<Prisma.ReportUpdateWithoutReportedInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.lazy(() => RequestStatusSchema), z.lazy(() => EnumRequestStatusFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  creationDate: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  reporter: z.lazy(() => UserUpdateOneWithoutReportsFiledNestedInputSchema).optional(),
  notifications: z.lazy(() => NotificationUpdateManyWithoutRelatedReportNestedInputSchema).optional(),
});

export default ReportUpdateWithoutReportedInputSchema;
