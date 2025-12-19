import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PrivateMessageIncludeSchema } from '../inputTypeSchemas/PrivateMessageIncludeSchema'
import { PrivateMessageWhereUniqueInputSchema } from '../inputTypeSchemas/PrivateMessageWhereUniqueInputSchema'
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"
// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const PrivateMessageSelectSchema: z.ZodType<Prisma.PrivateMessageSelect> = z.object({
  id: z.boolean().optional(),
  content: z.boolean().optional(),
  creationDate: z.boolean().optional(),
  senderId: z.boolean().optional(),
  receiverId: z.boolean().optional(),
  sender: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  receiver: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
}).strict()

export const PrivateMessageFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.PrivateMessageFindUniqueOrThrowArgs> = z.object({
  select: PrivateMessageSelectSchema.optional(),
  include: z.lazy(() => PrivateMessageIncludeSchema).optional(),
  where: PrivateMessageWhereUniqueInputSchema, 
}).strict();

export default PrivateMessageFindUniqueOrThrowArgsSchema;
