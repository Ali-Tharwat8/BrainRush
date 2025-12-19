import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFieldUpdateOperationsInputSchema } from './StringFieldUpdateOperationsInputSchema';
import { NotificationTypeSchema } from './NotificationTypeSchema';
import { EnumNotificationTypeFieldUpdateOperationsInputSchema } from './EnumNotificationTypeFieldUpdateOperationsInputSchema';
import { NotificationStatusSchema } from './NotificationStatusSchema';
import { EnumNotificationStatusFieldUpdateOperationsInputSchema } from './EnumNotificationStatusFieldUpdateOperationsInputSchema';
import { NullableStringFieldUpdateOperationsInputSchema } from './NullableStringFieldUpdateOperationsInputSchema';
import { DateTimeFieldUpdateOperationsInputSchema } from './DateTimeFieldUpdateOperationsInputSchema';
import { UserUpdateOneRequiredWithoutNotificationsReceivedNestedInputSchema } from './UserUpdateOneRequiredWithoutNotificationsReceivedNestedInputSchema';
import { UserUpdateOneRequiredWithoutNotificationsCausedNestedInputSchema } from './UserUpdateOneRequiredWithoutNotificationsCausedNestedInputSchema';
import { PartyUpdateOneWithoutNotificationsNestedInputSchema } from './PartyUpdateOneWithoutNotificationsNestedInputSchema';
import { ReportUpdateOneWithoutNotificationsNestedInputSchema } from './ReportUpdateOneWithoutNotificationsNestedInputSchema';
import { RequestUpdateOneWithoutNotificationsNestedInputSchema } from './RequestUpdateOneWithoutNotificationsNestedInputSchema';

export const NotificationUpdateInputSchema: z.ZodType<Prisma.NotificationUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  type: z.union([ z.lazy(() => NotificationTypeSchema), z.lazy(() => EnumNotificationTypeFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.lazy(() => NotificationStatusSchema), z.lazy(() => EnumNotificationStatusFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  targetUser: z.lazy(() => UserUpdateOneRequiredWithoutNotificationsReceivedNestedInputSchema).optional(),
  causerUser: z.lazy(() => UserUpdateOneRequiredWithoutNotificationsCausedNestedInputSchema).optional(),
  relatedParty: z.lazy(() => PartyUpdateOneWithoutNotificationsNestedInputSchema).optional(),
  relatedReport: z.lazy(() => ReportUpdateOneWithoutNotificationsNestedInputSchema).optional(),
  relatedRequest: z.lazy(() => RequestUpdateOneWithoutNotificationsNestedInputSchema).optional(),
});

export default NotificationUpdateInputSchema;
