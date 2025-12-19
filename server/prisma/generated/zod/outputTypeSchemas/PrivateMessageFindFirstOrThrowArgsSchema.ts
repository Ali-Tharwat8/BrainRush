import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PrivateMessageIncludeSchema } from '../inputTypeSchemas/PrivateMessageIncludeSchema'
import { PrivateMessageWhereInputSchema } from '../inputTypeSchemas/PrivateMessageWhereInputSchema'
import { PrivateMessageOrderByWithRelationInputSchema } from '../inputTypeSchemas/PrivateMessageOrderByWithRelationInputSchema'
import { PrivateMessageWhereUniqueInputSchema } from '../inputTypeSchemas/PrivateMessageWhereUniqueInputSchema'
import { PrivateMessageScalarFieldEnumSchema } from '../inputTypeSchemas/PrivateMessageScalarFieldEnumSchema'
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

export const PrivateMessageFindFirstOrThrowArgsSchema: z.ZodType<Prisma.PrivateMessageFindFirstOrThrowArgs> = z.object({
  select: PrivateMessageSelectSchema.optional(),
  include: z.lazy(() => PrivateMessageIncludeSchema).optional(),
  where: PrivateMessageWhereInputSchema.optional(), 
  orderBy: z.union([ PrivateMessageOrderByWithRelationInputSchema.array(), PrivateMessageOrderByWithRelationInputSchema ]).optional(),
  cursor: PrivateMessageWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ PrivateMessageScalarFieldEnumSchema, PrivateMessageScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export default PrivateMessageFindFirstOrThrowArgsSchema;
