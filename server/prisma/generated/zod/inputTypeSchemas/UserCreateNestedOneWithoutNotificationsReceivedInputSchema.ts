import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutNotificationsReceivedInputSchema } from './UserCreateWithoutNotificationsReceivedInputSchema';
import { UserUncheckedCreateWithoutNotificationsReceivedInputSchema } from './UserUncheckedCreateWithoutNotificationsReceivedInputSchema';
import { UserCreateOrConnectWithoutNotificationsReceivedInputSchema } from './UserCreateOrConnectWithoutNotificationsReceivedInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';

export const UserCreateNestedOneWithoutNotificationsReceivedInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutNotificationsReceivedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutNotificationsReceivedInputSchema), z.lazy(() => UserUncheckedCreateWithoutNotificationsReceivedInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutNotificationsReceivedInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export default UserCreateNestedOneWithoutNotificationsReceivedInputSchema;
