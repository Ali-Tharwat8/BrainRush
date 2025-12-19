import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFieldUpdateOperationsInputSchema } from './StringFieldUpdateOperationsInputSchema';
import { RequestStatusSchema } from './RequestStatusSchema';
import { EnumRequestStatusFieldUpdateOperationsInputSchema } from './EnumRequestStatusFieldUpdateOperationsInputSchema';
import { DateTimeFieldUpdateOperationsInputSchema } from './DateTimeFieldUpdateOperationsInputSchema';
import { QuizPackUpdateOneRequiredWithoutRequestNestedInputSchema } from './QuizPackUpdateOneRequiredWithoutRequestNestedInputSchema';
import { UserUpdateOneRequiredWithoutRequestsSentNestedInputSchema } from './UserUpdateOneRequiredWithoutRequestsSentNestedInputSchema';

export const RequestUpdateWithoutNotificationsInputSchema: z.ZodType<Prisma.RequestUpdateWithoutNotificationsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.lazy(() => RequestStatusSchema), z.lazy(() => EnumRequestStatusFieldUpdateOperationsInputSchema) ]).optional(),
  creationDate: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  quizPack: z.lazy(() => QuizPackUpdateOneRequiredWithoutRequestNestedInputSchema).optional(),
  sender: z.lazy(() => UserUpdateOneRequiredWithoutRequestsSentNestedInputSchema).optional(),
});

export default RequestUpdateWithoutNotificationsInputSchema;
