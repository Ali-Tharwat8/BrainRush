import type { Prisma } from '@prisma/client';

import { z } from 'zod';

export const PrivateMessageUncheckedCreateWithoutReceiverInputSchema: z.ZodType<Prisma.PrivateMessageUncheckedCreateWithoutReceiverInput> = z.strictObject({
  id: z.string().optional(),
  content: z.string(),
  creationDate: z.coerce.date().optional(),
  senderId: z.string(),
});

export default PrivateMessageUncheckedCreateWithoutReceiverInputSchema;
