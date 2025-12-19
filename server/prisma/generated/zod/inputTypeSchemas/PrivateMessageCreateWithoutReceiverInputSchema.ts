import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateNestedOneWithoutMessagesSentInputSchema } from './UserCreateNestedOneWithoutMessagesSentInputSchema';

export const PrivateMessageCreateWithoutReceiverInputSchema: z.ZodType<Prisma.PrivateMessageCreateWithoutReceiverInput> = z.strictObject({
  id: z.string().optional(),
  content: z.string(),
  creationDate: z.coerce.date().optional(),
  sender: z.lazy(() => UserCreateNestedOneWithoutMessagesSentInputSchema),
});

export default PrivateMessageCreateWithoutReceiverInputSchema;
