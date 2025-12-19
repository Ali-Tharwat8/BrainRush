import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"

export const PrivateMessageSelectSchema: z.ZodType<Prisma.PrivateMessageSelect> = z.object({
  id: z.boolean().optional(),
  content: z.boolean().optional(),
  creationDate: z.boolean().optional(),
  senderId: z.boolean().optional(),
  receiverId: z.boolean().optional(),
  sender: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  receiver: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
}).strict()

export default PrivateMessageSelectSchema;
