import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserCreateWithoutFriendsInputSchema } from './UserCreateWithoutFriendsInputSchema';
import { UserUncheckedCreateWithoutFriendsInputSchema } from './UserUncheckedCreateWithoutFriendsInputSchema';

export const UserCreateOrConnectWithoutFriendsInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutFriendsInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutFriendsInputSchema), z.lazy(() => UserUncheckedCreateWithoutFriendsInputSchema) ]),
});

export default UserCreateOrConnectWithoutFriendsInputSchema;
