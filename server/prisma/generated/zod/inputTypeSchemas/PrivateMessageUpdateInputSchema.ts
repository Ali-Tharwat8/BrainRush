import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFieldUpdateOperationsInputSchema } from './StringFieldUpdateOperationsInputSchema';
import { DateTimeFieldUpdateOperationsInputSchema } from './DateTimeFieldUpdateOperationsInputSchema';
import { UserUpdateOneRequiredWithoutMessagesSentNestedInputSchema } from './UserUpdateOneRequiredWithoutMessagesSentNestedInputSchema';
import { UserUpdateOneRequiredWithoutMessagesReceivedNestedInputSchema } from './UserUpdateOneRequiredWithoutMessagesReceivedNestedInputSchema';

export const PrivateMessageUpdateInputSchema: z.ZodType<Prisma.PrivateMessageUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  creationDate: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  sender: z.lazy(() => UserUpdateOneRequiredWithoutMessagesSentNestedInputSchema).optional(),
  receiver: z.lazy(() => UserUpdateOneRequiredWithoutMessagesReceivedNestedInputSchema).optional(),
});

export default PrivateMessageUpdateInputSchema;
