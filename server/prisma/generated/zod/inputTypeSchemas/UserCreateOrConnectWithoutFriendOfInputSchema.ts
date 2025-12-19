import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserCreateWithoutFriendOfInputSchema } from './UserCreateWithoutFriendOfInputSchema';
import { UserUncheckedCreateWithoutFriendOfInputSchema } from './UserUncheckedCreateWithoutFriendOfInputSchema';

export const UserCreateOrConnectWithoutFriendOfInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutFriendOfInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutFriendOfInputSchema), z.lazy(() => UserUncheckedCreateWithoutFriendOfInputSchema) ]),
});

export default UserCreateOrConnectWithoutFriendOfInputSchema;
