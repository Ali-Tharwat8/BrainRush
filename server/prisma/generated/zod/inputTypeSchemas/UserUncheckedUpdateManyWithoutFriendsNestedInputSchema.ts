import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutFriendsInputSchema } from './UserCreateWithoutFriendsInputSchema';
import { UserUncheckedCreateWithoutFriendsInputSchema } from './UserUncheckedCreateWithoutFriendsInputSchema';
import { UserCreateOrConnectWithoutFriendsInputSchema } from './UserCreateOrConnectWithoutFriendsInputSchema';
import { UserUpsertWithWhereUniqueWithoutFriendsInputSchema } from './UserUpsertWithWhereUniqueWithoutFriendsInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateWithWhereUniqueWithoutFriendsInputSchema } from './UserUpdateWithWhereUniqueWithoutFriendsInputSchema';
import { UserUpdateManyWithWhereWithoutFriendsInputSchema } from './UserUpdateManyWithWhereWithoutFriendsInputSchema';
import { UserScalarWhereInputSchema } from './UserScalarWhereInputSchema';

export const UserUncheckedUpdateManyWithoutFriendsNestedInputSchema: z.ZodType<Prisma.UserUncheckedUpdateManyWithoutFriendsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutFriendsInputSchema), z.lazy(() => UserCreateWithoutFriendsInputSchema).array(), z.lazy(() => UserUncheckedCreateWithoutFriendsInputSchema), z.lazy(() => UserUncheckedCreateWithoutFriendsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => UserCreateOrConnectWithoutFriendsInputSchema), z.lazy(() => UserCreateOrConnectWithoutFriendsInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => UserUpsertWithWhereUniqueWithoutFriendsInputSchema), z.lazy(() => UserUpsertWithWhereUniqueWithoutFriendsInputSchema).array() ]).optional(),
  set: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => UserUpdateWithWhereUniqueWithoutFriendsInputSchema), z.lazy(() => UserUpdateWithWhereUniqueWithoutFriendsInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => UserUpdateManyWithWhereWithoutFriendsInputSchema), z.lazy(() => UserUpdateManyWithWhereWithoutFriendsInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => UserScalarWhereInputSchema), z.lazy(() => UserScalarWhereInputSchema).array() ]).optional(),
});

export default UserUncheckedUpdateManyWithoutFriendsNestedInputSchema;
