import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserCreateWithoutNotificationsCausedInputSchema } from './UserCreateWithoutNotificationsCausedInputSchema';
import { UserUncheckedCreateWithoutNotificationsCausedInputSchema } from './UserUncheckedCreateWithoutNotificationsCausedInputSchema';

export const UserCreateOrConnectWithoutNotificationsCausedInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutNotificationsCausedInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutNotificationsCausedInputSchema), z.lazy(() => UserUncheckedCreateWithoutNotificationsCausedInputSchema) ]),
});

export default UserCreateOrConnectWithoutNotificationsCausedInputSchema;
