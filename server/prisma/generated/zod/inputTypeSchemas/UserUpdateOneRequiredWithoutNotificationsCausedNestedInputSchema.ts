import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutNotificationsCausedInputSchema } from './UserCreateWithoutNotificationsCausedInputSchema';
import { UserUncheckedCreateWithoutNotificationsCausedInputSchema } from './UserUncheckedCreateWithoutNotificationsCausedInputSchema';
import { UserCreateOrConnectWithoutNotificationsCausedInputSchema } from './UserCreateOrConnectWithoutNotificationsCausedInputSchema';
import { UserUpsertWithoutNotificationsCausedInputSchema } from './UserUpsertWithoutNotificationsCausedInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateToOneWithWhereWithoutNotificationsCausedInputSchema } from './UserUpdateToOneWithWhereWithoutNotificationsCausedInputSchema';
import { UserUpdateWithoutNotificationsCausedInputSchema } from './UserUpdateWithoutNotificationsCausedInputSchema';
import { UserUncheckedUpdateWithoutNotificationsCausedInputSchema } from './UserUncheckedUpdateWithoutNotificationsCausedInputSchema';

export const UserUpdateOneRequiredWithoutNotificationsCausedNestedInputSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutNotificationsCausedNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutNotificationsCausedInputSchema), z.lazy(() => UserUncheckedCreateWithoutNotificationsCausedInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutNotificationsCausedInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutNotificationsCausedInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutNotificationsCausedInputSchema), z.lazy(() => UserUpdateWithoutNotificationsCausedInputSchema), z.lazy(() => UserUncheckedUpdateWithoutNotificationsCausedInputSchema) ]).optional(),
});

export default UserUpdateOneRequiredWithoutNotificationsCausedNestedInputSchema;
