import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationTypeSchema } from './NotificationTypeSchema';
import { NotificationStatusSchema } from './NotificationStatusSchema';
import { UserCreateNestedOneWithoutNotificationsReceivedInputSchema } from './UserCreateNestedOneWithoutNotificationsReceivedInputSchema';
import { UserCreateNestedOneWithoutNotificationsCausedInputSchema } from './UserCreateNestedOneWithoutNotificationsCausedInputSchema';
import { ReportCreateNestedOneWithoutNotificationsInputSchema } from './ReportCreateNestedOneWithoutNotificationsInputSchema';
import { RequestCreateNestedOneWithoutNotificationsInputSchema } from './RequestCreateNestedOneWithoutNotificationsInputSchema';

export const NotificationCreateWithoutRelatedPartyInputSchema: z.ZodType<Prisma.NotificationCreateWithoutRelatedPartyInput> = z.strictObject({
  id: z.string().optional(),
  type: z.lazy(() => NotificationTypeSchema),
  status: z.lazy(() => NotificationStatusSchema).optional(),
  content: z.string().optional().nullable(),
  createdAt: z.coerce.date().optional(),
  targetUser: z.lazy(() => UserCreateNestedOneWithoutNotificationsReceivedInputSchema),
  causerUser: z.lazy(() => UserCreateNestedOneWithoutNotificationsCausedInputSchema),
  relatedReport: z.lazy(() => ReportCreateNestedOneWithoutNotificationsInputSchema).optional(),
  relatedRequest: z.lazy(() => RequestCreateNestedOneWithoutNotificationsInputSchema).optional(),
});

export default NotificationCreateWithoutRelatedPartyInputSchema;
