import type { Prisma } from '@prisma/client';

import { z } from 'zod';

export const PrivateMessageCreateManyInputSchema: z.ZodType<Prisma.PrivateMessageCreateManyInput> = z.strictObject({
  id: z.string().optional(),
  content: z.string(),
  creationDate: z.coerce.date().optional(),
  senderId: z.string(),
  receiverId: z.string(),
});

export default PrivateMessageCreateManyInputSchema;
