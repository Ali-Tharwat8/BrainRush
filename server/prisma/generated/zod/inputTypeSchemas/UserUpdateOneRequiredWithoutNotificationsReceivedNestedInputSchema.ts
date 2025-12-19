import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutNotificationsReceivedInputSchema } from './UserCreateWithoutNotificationsReceivedInputSchema';
import { UserUncheckedCreateWithoutNotificationsReceivedInputSchema } from './UserUncheckedCreateWithoutNotificationsReceivedInputSchema';
import { UserCreateOrConnectWithoutNotificationsReceivedInputSchema } from './UserCreateOrConnectWithoutNotificationsReceivedInputSchema';
import { UserUpsertWithoutNotificationsReceivedInputSchema } from './UserUpsertWithoutNotificationsReceivedInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateToOneWithWhereWithoutNotificationsReceivedInputSchema } from './UserUpdateToOneWithWhereWithoutNotificationsReceivedInputSchema';
import { UserUpdateWithoutNotificationsReceivedInputSchema } from './UserUpdateWithoutNotificationsReceivedInputSchema';
import { UserUncheckedUpdateWithoutNotificationsReceivedInputSchema } from './UserUncheckedUpdateWithoutNotificationsReceivedInputSchema';

export const UserUpdateOneRequiredWithoutNotificationsReceivedNestedInputSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutNotificationsReceivedNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutNotificationsReceivedInputSchema), z.lazy(() => UserUncheckedCreateWithoutNotificationsReceivedInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutNotificationsReceivedInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutNotificationsReceivedInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutNotificationsReceivedInputSchema), z.lazy(() => UserUpdateWithoutNotificationsReceivedInputSchema), z.lazy(() => UserUncheckedUpdateWithoutNotificationsReceivedInputSchema) ]).optional(),
});

export default UserUpdateOneRequiredWithoutNotificationsReceivedNestedInputSchema;
