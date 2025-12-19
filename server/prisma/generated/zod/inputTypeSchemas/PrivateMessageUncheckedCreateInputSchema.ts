import type { Prisma } from '@prisma/client';

import { z } from 'zod';

export const PrivateMessageUncheckedCreateInputSchema: z.ZodType<Prisma.PrivateMessageUncheckedCreateInput> = z.strictObject({
  id: z.string().optional(),
  content: z.string(),
  creationDate: z.coerce.date().optional(),
  senderId: z.string(),
  receiverId: z.string(),
});

export default PrivateMessageUncheckedCreateInputSchema;
