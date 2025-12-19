import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserUpdateWithoutNotificationsCausedInputSchema } from './UserUpdateWithoutNotificationsCausedInputSchema';
import { UserUncheckedUpdateWithoutNotificationsCausedInputSchema } from './UserUncheckedUpdateWithoutNotificationsCausedInputSchema';

export const UserUpdateToOneWithWhereWithoutNotificationsCausedInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutNotificationsCausedInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutNotificationsCausedInputSchema), z.lazy(() => UserUncheckedUpdateWithoutNotificationsCausedInputSchema) ]),
});

export default UserUpdateToOneWithWhereWithoutNotificationsCausedInputSchema;
