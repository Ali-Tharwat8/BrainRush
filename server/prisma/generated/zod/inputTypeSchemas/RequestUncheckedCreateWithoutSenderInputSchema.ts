import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestStatusSchema } from './RequestStatusSchema';
import { NotificationUncheckedCreateNestedManyWithoutRelatedRequestInputSchema } from './NotificationUncheckedCreateNestedManyWithoutRelatedRequestInputSchema';

export const RequestUncheckedCreateWithoutSenderInputSchema: z.ZodType<Prisma.RequestUncheckedCreateWithoutSenderInput> = z.strictObject({
  id: z.string().optional(),
  status: z.lazy(() => RequestStatusSchema).optional(),
  creationDate: z.coerce.date().optional(),
  quizPackId: z.string(),
  notifications: z.lazy(() => NotificationUncheckedCreateNestedManyWithoutRelatedRequestInputSchema).optional(),
});

export default RequestUncheckedCreateWithoutSenderInputSchema;
