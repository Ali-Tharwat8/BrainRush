import type { Prisma } from '@prisma/client';

import { z } from 'zod';

export const PrivateMessageCreateManySenderInputSchema: z.ZodType<Prisma.PrivateMessageCreateManySenderInput> = z.strictObject({
  id: z.string().optional(),
  content: z.string(),
  creationDate: z.coerce.date().optional(),
  receiverId: z.string(),
});

export default PrivateMessageCreateManySenderInputSchema;
