import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { UserProfileIncludeSchema } from '../inputTypeSchemas/UserProfileIncludeSchema'
import { UserProfileWhereInputSchema } from '../inputTypeSchemas/UserProfileWhereInputSchema'
import { UserProfileOrderByWithRelationInputSchema } from '../inputTypeSchemas/UserProfileOrderByWithRelationInputSchema'
import { UserProfileWhereUniqueInputSchema } from '../inputTypeSchemas/UserProfileWhereUniqueInputSchema'
import { UserProfileScalarFieldEnumSchema } from '../inputTypeSchemas/UserProfileScalarFieldEnumSchema'
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"
// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const UserProfileSelectSchema: z.ZodType<Prisma.UserProfileSelect> = z.object({
  userId: z.boolean().optional(),
  hungScore: z.boolean().optional(),
  questionScore: z.boolean().optional(),
  displayName: z.boolean().optional(),
  avatarUrl: z.boolean().optional(),
  bio: z.boolean().optional(),
  status: z.boolean().optional(),
  lastSeenAt: z.boolean().optional(),
  coins: z.boolean().optional(),
  user: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
}).strict()

export const UserProfileFindFirstOrThrowArgsSchema: z.ZodType<Prisma.UserProfileFindFirstOrThrowArgs> = z.object({
  select: UserProfileSelectSchema.optional(),
  include: z.lazy(() => UserProfileIncludeSchema).optional(),
  where: UserProfileWhereInputSchema.optional(), 
  orderBy: z.union([ UserProfileOrderByWithRelationInputSchema.array(), UserProfileOrderByWithRelationInputSchema ]).optional(),
  cursor: UserProfileWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ UserProfileScalarFieldEnumSchema, UserProfileScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export default UserProfileFindFirstOrThrowArgsSchema;
