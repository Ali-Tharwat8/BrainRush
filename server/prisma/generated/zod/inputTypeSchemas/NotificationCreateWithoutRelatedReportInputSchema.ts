import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationTypeSchema } from './NotificationTypeSchema';
import { NotificationStatusSchema } from './NotificationStatusSchema';
import { UserCreateNestedOneWithoutNotificationsReceivedInputSchema } from './UserCreateNestedOneWithoutNotificationsReceivedInputSchema';
import { UserCreateNestedOneWithoutNotificationsCausedInputSchema } from './UserCreateNestedOneWithoutNotificationsCausedInputSchema';
import { PartyCreateNestedOneWithoutNotificationsInputSchema } from './PartyCreateNestedOneWithoutNotificationsInputSchema';
import { RequestCreateNestedOneWithoutNotificationsInputSchema } from './RequestCreateNestedOneWithoutNotificationsInputSchema';

export const NotificationCreateWithoutRelatedReportInputSchema: z.ZodType<Prisma.NotificationCreateWithoutRelatedReportInput> = z.strictObject({
  id: z.string().optional(),
  type: z.lazy(() => NotificationTypeSchema),
  status: z.lazy(() => NotificationStatusSchema).optional(),
  content: z.string().optional().nullable(),
  createdAt: z.coerce.date().optional(),
  targetUser: z.lazy(() => UserCreateNestedOneWithoutNotificationsReceivedInputSchema),
  causerUser: z.lazy(() => UserCreateNestedOneWithoutNotificationsCausedInputSchema),
  relatedParty: z.lazy(() => PartyCreateNestedOneWithoutNotificationsInputSchema).optional(),
  relatedRequest: z.lazy(() => RequestCreateNestedOneWithoutNotificationsInputSchema).optional(),
});

export default NotificationCreateWithoutRelatedReportInputSchema;
