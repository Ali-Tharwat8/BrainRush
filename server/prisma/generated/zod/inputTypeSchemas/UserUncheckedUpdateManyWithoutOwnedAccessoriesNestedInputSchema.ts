import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutOwnedAccessoriesInputSchema } from './UserCreateWithoutOwnedAccessoriesInputSchema';
import { UserUncheckedCreateWithoutOwnedAccessoriesInputSchema } from './UserUncheckedCreateWithoutOwnedAccessoriesInputSchema';
import { UserCreateOrConnectWithoutOwnedAccessoriesInputSchema } from './UserCreateOrConnectWithoutOwnedAccessoriesInputSchema';
import { UserUpsertWithWhereUniqueWithoutOwnedAccessoriesInputSchema } from './UserUpsertWithWhereUniqueWithoutOwnedAccessoriesInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateWithWhereUniqueWithoutOwnedAccessoriesInputSchema } from './UserUpdateWithWhereUniqueWithoutOwnedAccessoriesInputSchema';
import { UserUpdateManyWithWhereWithoutOwnedAccessoriesInputSchema } from './UserUpdateManyWithWhereWithoutOwnedAccessoriesInputSchema';
import { UserScalarWhereInputSchema } from './UserScalarWhereInputSchema';

export const UserUncheckedUpdateManyWithoutOwnedAccessoriesNestedInputSchema: z.ZodType<Prisma.UserUncheckedUpdateManyWithoutOwnedAccessoriesNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutOwnedAccessoriesInputSchema), z.lazy(() => UserCreateWithoutOwnedAccessoriesInputSchema).array(), z.lazy(() => UserUncheckedCreateWithoutOwnedAccessoriesInputSchema), z.lazy(() => UserUncheckedCreateWithoutOwnedAccessoriesInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => UserCreateOrConnectWithoutOwnedAccessoriesInputSchema), z.lazy(() => UserCreateOrConnectWithoutOwnedAccessoriesInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => UserUpsertWithWhereUniqueWithoutOwnedAccessoriesInputSchema), z.lazy(() => UserUpsertWithWhereUniqueWithoutOwnedAccessoriesInputSchema).array() ]).optional(),
  set: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => UserUpdateWithWhereUniqueWithoutOwnedAccessoriesInputSchema), z.lazy(() => UserUpdateWithWhereUniqueWithoutOwnedAccessoriesInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => UserUpdateManyWithWhereWithoutOwnedAccessoriesInputSchema), z.lazy(() => UserUpdateManyWithWhereWithoutOwnedAccessoriesInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => UserScalarWhereInputSchema), z.lazy(() => UserScalarWhereInputSchema).array() ]).optional(),
});

export default UserUncheckedUpdateManyWithoutOwnedAccessoriesNestedInputSchema;
