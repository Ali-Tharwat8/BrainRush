import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutNotificationsCausedInputSchema } from './UserCreateWithoutNotificationsCausedInputSchema';
import { UserUncheckedCreateWithoutNotificationsCausedInputSchema } from './UserUncheckedCreateWithoutNotificationsCausedInputSchema';
import { UserCreateOrConnectWithoutNotificationsCausedInputSchema } from './UserCreateOrConnectWithoutNotificationsCausedInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';

export const UserCreateNestedOneWithoutNotificationsCausedInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutNotificationsCausedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutNotificationsCausedInputSchema), z.lazy(() => UserUncheckedCreateWithoutNotificationsCausedInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutNotificationsCausedInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export default UserCreateNestedOneWithoutNotificationsCausedInputSchema;
