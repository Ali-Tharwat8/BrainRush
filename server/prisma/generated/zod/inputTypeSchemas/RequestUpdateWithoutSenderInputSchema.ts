import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFieldUpdateOperationsInputSchema } from './StringFieldUpdateOperationsInputSchema';
import { RequestStatusSchema } from './RequestStatusSchema';
import { EnumRequestStatusFieldUpdateOperationsInputSchema } from './EnumRequestStatusFieldUpdateOperationsInputSchema';
import { DateTimeFieldUpdateOperationsInputSchema } from './DateTimeFieldUpdateOperationsInputSchema';
import { QuizPackUpdateOneRequiredWithoutRequestNestedInputSchema } from './QuizPackUpdateOneRequiredWithoutRequestNestedInputSchema';
import { NotificationUpdateManyWithoutRelatedRequestNestedInputSchema } from './NotificationUpdateManyWithoutRelatedRequestNestedInputSchema';

export const RequestUpdateWithoutSenderInputSchema: z.ZodType<Prisma.RequestUpdateWithoutSenderInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.lazy(() => RequestStatusSchema), z.lazy(() => EnumRequestStatusFieldUpdateOperationsInputSchema) ]).optional(),
  creationDate: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  quizPack: z.lazy(() => QuizPackUpdateOneRequiredWithoutRequestNestedInputSchema).optional(),
  notifications: z.lazy(() => NotificationUpdateManyWithoutRelatedRequestNestedInputSchema).optional(),
});

export default RequestUpdateWithoutSenderInputSchema;
