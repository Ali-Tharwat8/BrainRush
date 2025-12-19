import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserUpdateWithoutNotificationsCausedInputSchema } from './UserUpdateWithoutNotificationsCausedInputSchema';
import { UserUncheckedUpdateWithoutNotificationsCausedInputSchema } from './UserUncheckedUpdateWithoutNotificationsCausedInputSchema';
import { UserCreateWithoutNotificationsCausedInputSchema } from './UserCreateWithoutNotificationsCausedInputSchema';
import { UserUncheckedCreateWithoutNotificationsCausedInputSchema } from './UserUncheckedCreateWithoutNotificationsCausedInputSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';

export const UserUpsertWithoutNotificationsCausedInputSchema: z.ZodType<Prisma.UserUpsertWithoutNotificationsCausedInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutNotificationsCausedInputSchema), z.lazy(() => UserUncheckedUpdateWithoutNotificationsCausedInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutNotificationsCausedInputSchema), z.lazy(() => UserUncheckedCreateWithoutNotificationsCausedInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export default UserUpsertWithoutNotificationsCausedInputSchema;
