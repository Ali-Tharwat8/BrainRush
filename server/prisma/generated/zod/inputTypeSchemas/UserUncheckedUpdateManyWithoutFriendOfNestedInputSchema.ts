import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutFriendOfInputSchema } from './UserCreateWithoutFriendOfInputSchema';
import { UserUncheckedCreateWithoutFriendOfInputSchema } from './UserUncheckedCreateWithoutFriendOfInputSchema';
import { UserCreateOrConnectWithoutFriendOfInputSchema } from './UserCreateOrConnectWithoutFriendOfInputSchema';
import { UserUpsertWithWhereUniqueWithoutFriendOfInputSchema } from './UserUpsertWithWhereUniqueWithoutFriendOfInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateWithWhereUniqueWithoutFriendOfInputSchema } from './UserUpdateWithWhereUniqueWithoutFriendOfInputSchema';
import { UserUpdateManyWithWhereWithoutFriendOfInputSchema } from './UserUpdateManyWithWhereWithoutFriendOfInputSchema';
import { UserScalarWhereInputSchema } from './UserScalarWhereInputSchema';

export const UserUncheckedUpdateManyWithoutFriendOfNestedInputSchema: z.ZodType<Prisma.UserUncheckedUpdateManyWithoutFriendOfNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutFriendOfInputSchema), z.lazy(() => UserCreateWithoutFriendOfInputSchema).array(), z.lazy(() => UserUncheckedCreateWithoutFriendOfInputSchema), z.lazy(() => UserUncheckedCreateWithoutFriendOfInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => UserCreateOrConnectWithoutFriendOfInputSchema), z.lazy(() => UserCreateOrConnectWithoutFriendOfInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => UserUpsertWithWhereUniqueWithoutFriendOfInputSchema), z.lazy(() => UserUpsertWithWhereUniqueWithoutFriendOfInputSchema).array() ]).optional(),
  set: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => UserUpdateWithWhereUniqueWithoutFriendOfInputSchema), z.lazy(() => UserUpdateWithWhereUniqueWithoutFriendOfInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => UserUpdateManyWithWhereWithoutFriendOfInputSchema), z.lazy(() => UserUpdateManyWithWhereWithoutFriendOfInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => UserScalarWhereInputSchema), z.lazy(() => UserScalarWhereInputSchema).array() ]).optional(),
});

export default UserUncheckedUpdateManyWithoutFriendOfNestedInputSchema;
