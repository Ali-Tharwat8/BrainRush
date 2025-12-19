import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestStatusSchema } from './RequestStatusSchema';
import { NotificationUncheckedCreateNestedManyWithoutRelatedRequestInputSchema } from './NotificationUncheckedCreateNestedManyWithoutRelatedRequestInputSchema';

export const RequestUncheckedCreateWithoutQuizPackInputSchema: z.ZodType<Prisma.RequestUncheckedCreateWithoutQuizPackInput> = z.strictObject({
  id: z.string().optional(),
  status: z.lazy(() => RequestStatusSchema).optional(),
  creationDate: z.coerce.date().optional(),
  senderId: z.string(),
  notifications: z.lazy(() => NotificationUncheckedCreateNestedManyWithoutRelatedRequestInputSchema).optional(),
});

export default RequestUncheckedCreateWithoutQuizPackInputSchema;
