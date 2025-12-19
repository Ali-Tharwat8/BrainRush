import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateNestedOneWithoutMessagesSentInputSchema } from './UserCreateNestedOneWithoutMessagesSentInputSchema';
import { UserCreateNestedOneWithoutMessagesReceivedInputSchema } from './UserCreateNestedOneWithoutMessagesReceivedInputSchema';

export const PrivateMessageCreateInputSchema: z.ZodType<Prisma.PrivateMessageCreateInput> = z.strictObject({
  id: z.string().optional(),
  content: z.string(),
  creationDate: z.coerce.date().optional(),
  sender: z.lazy(() => UserCreateNestedOneWithoutMessagesSentInputSchema),
  receiver: z.lazy(() => UserCreateNestedOneWithoutMessagesReceivedInputSchema),
});

export default PrivateMessageCreateInputSchema;
