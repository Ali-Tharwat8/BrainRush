import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserProfileStatusSchema } from './UserProfileStatusSchema';
import { UserCreateNestedOneWithoutUserProfileInputSchema } from './UserCreateNestedOneWithoutUserProfileInputSchema';

export const UserProfileCreateInputSchema: z.ZodType<Prisma.UserProfileCreateInput> = z.strictObject({
  hungScore: z.number().int().optional(),
  questionScore: z.number().int().optional(),
  displayName: z.string().optional(),
  avatarUrl: z.string().optional(),
  bio: z.string().optional().nullable(),
  status: z.lazy(() => UserProfileStatusSchema).optional(),
  lastSeenAt: z.coerce.date().optional(),
  coins: z.number().int().optional(),
  user: z.lazy(() => UserCreateNestedOneWithoutUserProfileInputSchema).optional(),
});

export default UserProfileCreateInputSchema;
