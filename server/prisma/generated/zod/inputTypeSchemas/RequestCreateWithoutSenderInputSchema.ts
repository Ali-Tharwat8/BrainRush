import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestStatusSchema } from './RequestStatusSchema';
import { QuizPackCreateNestedOneWithoutRequestInputSchema } from './QuizPackCreateNestedOneWithoutRequestInputSchema';
import { NotificationCreateNestedManyWithoutRelatedRequestInputSchema } from './NotificationCreateNestedManyWithoutRelatedRequestInputSchema';

export const RequestCreateWithoutSenderInputSchema: z.ZodType<Prisma.RequestCreateWithoutSenderInput> = z.strictObject({
  id: z.string().optional(),
  status: z.lazy(() => RequestStatusSchema).optional(),
  creationDate: z.coerce.date().optional(),
  quizPack: z.lazy(() => QuizPackCreateNestedOneWithoutRequestInputSchema),
  notifications: z.lazy(() => NotificationCreateNestedManyWithoutRelatedRequestInputSchema).optional(),
});

export default RequestCreateWithoutSenderInputSchema;
