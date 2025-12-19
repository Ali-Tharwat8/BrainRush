import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationTypeSchema } from './NotificationTypeSchema';
import { NotificationStatusSchema } from './NotificationStatusSchema';

export const NotificationUncheckedCreateWithoutTargetUserInputSchema: z.ZodType<Prisma.NotificationUncheckedCreateWithoutTargetUserInput> = z.strictObject({
  id: z.string().optional(),
  type: z.lazy(() => NotificationTypeSchema),
  status: z.lazy(() => NotificationStatusSchema).optional(),
  content: z.string().optional().nullable(),
  createdAt: z.coerce.date().optional(),
  causerId: z.string(),
  partyRoomCode: z.string().optional().nullable(),
  reportId: z.string().optional().nullable(),
  requestId: z.string().optional().nullable(),
});

export default NotificationUncheckedCreateWithoutTargetUserInputSchema;
