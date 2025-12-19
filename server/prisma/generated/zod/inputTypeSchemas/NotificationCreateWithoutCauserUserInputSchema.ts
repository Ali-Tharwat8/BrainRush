import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationTypeSchema } from './NotificationTypeSchema';
import { NotificationStatusSchema } from './NotificationStatusSchema';
import { UserCreateNestedOneWithoutNotificationsReceivedInputSchema } from './UserCreateNestedOneWithoutNotificationsReceivedInputSchema';
import { PartyCreateNestedOneWithoutNotificationsInputSchema } from './PartyCreateNestedOneWithoutNotificationsInputSchema';
import { ReportCreateNestedOneWithoutNotificationsInputSchema } from './ReportCreateNestedOneWithoutNotificationsInputSchema';
import { RequestCreateNestedOneWithoutNotificationsInputSchema } from './RequestCreateNestedOneWithoutNotificationsInputSchema';

export const NotificationCreateWithoutCauserUserInputSchema: z.ZodType<Prisma.NotificationCreateWithoutCauserUserInput> = z.strictObject({
  id: z.string().optional(),
  type: z.lazy(() => NotificationTypeSchema),
  status: z.lazy(() => NotificationStatusSchema).optional(),
  content: z.string().optional().nullable(),
  createdAt: z.coerce.date().optional(),
  targetUser: z.lazy(() => UserCreateNestedOneWithoutNotificationsReceivedInputSchema),
  relatedParty: z.lazy(() => PartyCreateNestedOneWithoutNotificationsInputSchema).optional(),
  relatedReport: z.lazy(() => ReportCreateNestedOneWithoutNotificationsInputSchema).optional(),
  relatedRequest: z.lazy(() => RequestCreateNestedOneWithoutNotificationsInputSchema).optional(),
});

export default NotificationCreateWithoutCauserUserInputSchema;
