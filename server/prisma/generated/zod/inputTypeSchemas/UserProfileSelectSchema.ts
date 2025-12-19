import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"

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

export default UserProfileSelectSchema;
