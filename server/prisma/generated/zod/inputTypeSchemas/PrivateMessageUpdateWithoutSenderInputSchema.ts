import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFieldUpdateOperationsInputSchema } from './StringFieldUpdateOperationsInputSchema';
import { DateTimeFieldUpdateOperationsInputSchema } from './DateTimeFieldUpdateOperationsInputSchema';
import { UserUpdateOneRequiredWithoutMessagesReceivedNestedInputSchema } from './UserUpdateOneRequiredWithoutMessagesReceivedNestedInputSchema';

export const PrivateMessageUpdateWithoutSenderInputSchema: z.ZodType<Prisma.PrivateMessageUpdateWithoutSenderInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  creationDate: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  receiver: z.lazy(() => UserUpdateOneRequiredWithoutMessagesReceivedNestedInputSchema).optional(),
});

export default PrivateMessageUpdateWithoutSenderInputSchema;
