import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PrivateMessageIncludeSchema } from '../inputTypeSchemas/PrivateMessageIncludeSchema'
import { PrivateMessageWhereUniqueInputSchema } from '../inputTypeSchemas/PrivateMessageWhereUniqueInputSchema'
import { PrivateMessageCreateInputSchema } from '../inputTypeSchemas/PrivateMessageCreateInputSchema'
import { PrivateMessageUncheckedCreateInputSchema } from '../inputTypeSchemas/PrivateMessageUncheckedCreateInputSchema'
import { PrivateMessageUpdateInputSchema } from '../inputTypeSchemas/PrivateMessageUpdateInputSchema'
import { PrivateMessageUncheckedUpdateInputSchema } from '../inputTypeSchemas/PrivateMessageUncheckedUpdateInputSchema'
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

export const PrivateMessageUpsertArgsSchema: z.ZodType<Prisma.PrivateMessageUpsertArgs> = z.object({
  select: PrivateMessageSelectSchema.optional(),
  include: z.lazy(() => PrivateMessageIncludeSchema).optional(),
  where: PrivateMessageWhereUniqueInputSchema, 
  create: z.union([ PrivateMessageCreateInputSchema, PrivateMessageUncheckedCreateInputSchema ]),
  update: z.union([ PrivateMessageUpdateInputSchema, PrivateMessageUncheckedUpdateInputSchema ]),
}).strict();

export default PrivateMessageUpsertArgsSchema;
