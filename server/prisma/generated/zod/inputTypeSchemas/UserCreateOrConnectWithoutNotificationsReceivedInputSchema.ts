import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserCreateWithoutNotificationsReceivedInputSchema } from './UserCreateWithoutNotificationsReceivedInputSchema';
import { UserUncheckedCreateWithoutNotificationsReceivedInputSchema } from './UserUncheckedCreateWithoutNotificationsReceivedInputSchema';

export const UserCreateOrConnectWithoutNotificationsReceivedInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutNotificationsReceivedInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutNotificationsReceivedInputSchema), z.lazy(() => UserUncheckedCreateWithoutNotificationsReceivedInputSchema) ]),
});

export default UserCreateOrConnectWithoutNotificationsReceivedInputSchema;
