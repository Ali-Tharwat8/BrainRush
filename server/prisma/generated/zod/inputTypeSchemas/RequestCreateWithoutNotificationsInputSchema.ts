import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestStatusSchema } from './RequestStatusSchema';
import { QuizPackCreateNestedOneWithoutRequestInputSchema } from './QuizPackCreateNestedOneWithoutRequestInputSchema';
import { UserCreateNestedOneWithoutRequestsSentInputSchema } from './UserCreateNestedOneWithoutRequestsSentInputSchema';

export const RequestCreateWithoutNotificationsInputSchema: z.ZodType<Prisma.RequestCreateWithoutNotificationsInput> = z.strictObject({
  id: z.string().optional(),
  status: z.lazy(() => RequestStatusSchema).optional(),
  creationDate: z.coerce.date().optional(),
  quizPack: z.lazy(() => QuizPackCreateNestedOneWithoutRequestInputSchema),
  sender: z.lazy(() => UserCreateNestedOneWithoutRequestsSentInputSchema),
});

export default RequestCreateWithoutNotificationsInputSchema;
