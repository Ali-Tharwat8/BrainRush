import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { UserProfileIncludeSchema } from '../inputTypeSchemas/UserProfileIncludeSchema'
import { UserProfileWhereUniqueInputSchema } from '../inputTypeSchemas/UserProfileWhereUniqueInputSchema'
import { UserProfileCreateInputSchema } from '../inputTypeSchemas/UserProfileCreateInputSchema'
import { UserProfileUncheckedCreateInputSchema } from '../inputTypeSchemas/UserProfileUncheckedCreateInputSchema'
import { UserProfileUpdateInputSchema } from '../inputTypeSchemas/UserProfileUpdateInputSchema'
import { UserProfileUncheckedUpdateInputSchema } from '../inputTypeSchemas/UserProfileUncheckedUpdateInputSchema'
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

export const UserProfileUpsertArgsSchema: z.ZodType<Prisma.UserProfileUpsertArgs> = z.object({
  select: UserProfileSelectSchema.optional(),
  include: z.lazy(() => UserProfileIncludeSchema).optional(),
  where: UserProfileWhereUniqueInputSchema, 
  create: z.union([ UserProfileCreateInputSchema, UserProfileUncheckedCreateInputSchema ]),
  update: z.union([ UserProfileUpdateInputSchema, UserProfileUncheckedUpdateInputSchema ]),
}).strict();

export default UserProfileUpsertArgsSchema;
