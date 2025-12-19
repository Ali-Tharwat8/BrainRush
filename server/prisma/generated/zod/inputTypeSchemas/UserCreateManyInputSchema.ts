import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserStatusSchema } from './UserStatusSchema';
import { RoleSchema } from './RoleSchema';

export const UserCreateManyInputSchema: z.ZodType<Prisma.UserCreateManyInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string(),
  password: z.string(),
  status: z.lazy(() => UserStatusSchema).optional(),
  role: z.lazy(() => RoleSchema).optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  passwordResetToken: z.string().optional().nullable(),
  passwordResetExpires: z.coerce.date().optional().nullable(),
  equippedAccessoryId: z.string().optional().nullable(),
});

export default UserCreateManyInputSchema;
