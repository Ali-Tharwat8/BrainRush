import type { Prisma } from '@prisma/client';

import { z } from 'zod';

export const PrivateMessageUncheckedCreateWithoutSenderInputSchema: z.ZodType<Prisma.PrivateMessageUncheckedCreateWithoutSenderInput> = z.strictObject({
  id: z.string().optional(),
  content: z.string(),
  creationDate: z.coerce.date().optional(),
  receiverId: z.string(),
});

export default PrivateMessageUncheckedCreateWithoutSenderInputSchema;
