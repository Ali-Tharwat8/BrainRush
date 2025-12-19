import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserUpdateWithoutNotificationsReceivedInputSchema } from './UserUpdateWithoutNotificationsReceivedInputSchema';
import { UserUncheckedUpdateWithoutNotificationsReceivedInputSchema } from './UserUncheckedUpdateWithoutNotificationsReceivedInputSchema';
import { UserCreateWithoutNotificationsReceivedInputSchema } from './UserCreateWithoutNotificationsReceivedInputSchema';
import { UserUncheckedCreateWithoutNotificationsReceivedInputSchema } from './UserUncheckedCreateWithoutNotificationsReceivedInputSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';

export const UserUpsertWithoutNotificationsReceivedInputSchema: z.ZodType<Prisma.UserUpsertWithoutNotificationsReceivedInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutNotificationsReceivedInputSchema), z.lazy(() => UserUncheckedUpdateWithoutNotificationsReceivedInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutNotificationsReceivedInputSchema), z.lazy(() => UserUncheckedCreateWithoutNotificationsReceivedInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export default UserUpsertWithoutNotificationsReceivedInputSchema;
