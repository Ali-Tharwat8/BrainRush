import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestStatusSchema } from './RequestStatusSchema';
import { NotificationUncheckedCreateNestedManyWithoutRelatedRequestInputSchema } from './NotificationUncheckedCreateNestedManyWithoutRelatedRequestInputSchema';

export const RequestUncheckedCreateInputSchema: z.ZodType<Prisma.RequestUncheckedCreateInput> = z.strictObject({
  id: z.string().optional(),
  status: z.lazy(() => RequestStatusSchema).optional(),
  creationDate: z.coerce.date().optional(),
  quizPackId: z.string(),
  senderId: z.string(),
  notifications: z.lazy(() => NotificationUncheckedCreateNestedManyWithoutRelatedRequestInputSchema).optional(),
});

export default RequestUncheckedCreateInputSchema;
