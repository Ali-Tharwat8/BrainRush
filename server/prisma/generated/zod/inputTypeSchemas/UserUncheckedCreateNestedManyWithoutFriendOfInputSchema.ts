import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutFriendOfInputSchema } from './UserCreateWithoutFriendOfInputSchema';
import { UserUncheckedCreateWithoutFriendOfInputSchema } from './UserUncheckedCreateWithoutFriendOfInputSchema';
import { UserCreateOrConnectWithoutFriendOfInputSchema } from './UserCreateOrConnectWithoutFriendOfInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';

export const UserUncheckedCreateNestedManyWithoutFriendOfInputSchema: z.ZodType<Prisma.UserUncheckedCreateNestedManyWithoutFriendOfInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutFriendOfInputSchema), z.lazy(() => UserCreateWithoutFriendOfInputSchema).array(), z.lazy(() => UserUncheckedCreateWithoutFriendOfInputSchema), z.lazy(() => UserUncheckedCreateWithoutFriendOfInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => UserCreateOrConnectWithoutFriendOfInputSchema), z.lazy(() => UserCreateOrConnectWithoutFriendOfInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
});

export default UserUncheckedCreateNestedManyWithoutFriendOfInputSchema;
