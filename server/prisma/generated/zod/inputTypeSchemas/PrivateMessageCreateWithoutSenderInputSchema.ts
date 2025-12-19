import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateNestedOneWithoutMessagesReceivedInputSchema } from './UserCreateNestedOneWithoutMessagesReceivedInputSchema';

export const PrivateMessageCreateWithoutSenderInputSchema: z.ZodType<Prisma.PrivateMessageCreateWithoutSenderInput> = z.strictObject({
  id: z.string().optional(),
  content: z.string(),
  creationDate: z.coerce.date().optional(),
  receiver: z.lazy(() => UserCreateNestedOneWithoutMessagesReceivedInputSchema),
});

export default PrivateMessageCreateWithoutSenderInputSchema;
