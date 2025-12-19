import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestStatusSchema } from './RequestStatusSchema';
import { UserCreateNestedOneWithoutRequestsSentInputSchema } from './UserCreateNestedOneWithoutRequestsSentInputSchema';
import { NotificationCreateNestedManyWithoutRelatedRequestInputSchema } from './NotificationCreateNestedManyWithoutRelatedRequestInputSchema';

export const RequestCreateWithoutQuizPackInputSchema: z.ZodType<Prisma.RequestCreateWithoutQuizPackInput> = z.strictObject({
  id: z.string().optional(),
  status: z.lazy(() => RequestStatusSchema).optional(),
  creationDate: z.coerce.date().optional(),
  sender: z.lazy(() => UserCreateNestedOneWithoutRequestsSentInputSchema),
  notifications: z.lazy(() => NotificationCreateNestedManyWithoutRelatedRequestInputSchema).optional(),
});

export default RequestCreateWithoutQuizPackInputSchema;
