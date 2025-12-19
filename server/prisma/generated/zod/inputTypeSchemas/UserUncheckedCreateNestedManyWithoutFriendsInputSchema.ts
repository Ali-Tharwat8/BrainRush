import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutFriendsInputSchema } from './UserCreateWithoutFriendsInputSchema';
import { UserUncheckedCreateWithoutFriendsInputSchema } from './UserUncheckedCreateWithoutFriendsInputSchema';
import { UserCreateOrConnectWithoutFriendsInputSchema } from './UserCreateOrConnectWithoutFriendsInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';

export const UserUncheckedCreateNestedManyWithoutFriendsInputSchema: z.ZodType<Prisma.UserUncheckedCreateNestedManyWithoutFriendsInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutFriendsInputSchema), z.lazy(() => UserCreateWithoutFriendsInputSchema).array(), z.lazy(() => UserUncheckedCreateWithoutFriendsInputSchema), z.lazy(() => UserUncheckedCreateWithoutFriendsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => UserCreateOrConnectWithoutFriendsInputSchema), z.lazy(() => UserCreateOrConnectWithoutFriendsInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
});

export default UserUncheckedCreateNestedManyWithoutFriendsInputSchema;
