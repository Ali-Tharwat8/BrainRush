import type { Prisma } from '@prisma/client';

import { z } from 'zod';

export const PrivateMessageCreateManyReceiverInputSchema: z.ZodType<Prisma.PrivateMessageCreateManyReceiverInput> = z.strictObject({
  id: z.string().optional(),
  content: z.string(),
  creationDate: z.coerce.date().optional(),
  senderId: z.string(),
});

export default PrivateMessageCreateManyReceiverInputSchema;
