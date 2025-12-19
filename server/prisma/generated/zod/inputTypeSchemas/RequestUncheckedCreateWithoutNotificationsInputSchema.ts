import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestStatusSchema } from './RequestStatusSchema';

export const RequestUncheckedCreateWithoutNotificationsInputSchema: z.ZodType<Prisma.RequestUncheckedCreateWithoutNotificationsInput> = z.strictObject({
  id: z.string().optional(),
  status: z.lazy(() => RequestStatusSchema).optional(),
  creationDate: z.coerce.date().optional(),
  quizPackId: z.string(),
  senderId: z.string(),
});

export default RequestUncheckedCreateWithoutNotificationsInputSchema;
