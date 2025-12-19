import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutAddedAccessoriesInputSchema } from './UserCreateWithoutAddedAccessoriesInputSchema';
import { UserUncheckedCreateWithoutAddedAccessoriesInputSchema } from './UserUncheckedCreateWithoutAddedAccessoriesInputSchema';
import { UserCreateOrConnectWithoutAddedAccessoriesInputSchema } from './UserCreateOrConnectWithoutAddedAccessoriesInputSchema';
import { UserUpsertWithoutAddedAccessoriesInputSchema } from './UserUpsertWithoutAddedAccessoriesInputSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateToOneWithWhereWithoutAddedAccessoriesInputSchema } from './UserUpdateToOneWithWhereWithoutAddedAccessoriesInputSchema';
import { UserUpdateWithoutAddedAccessoriesInputSchema } from './UserUpdateWithoutAddedAccessoriesInputSchema';
import { UserUncheckedUpdateWithoutAddedAccessoriesInputSchema } from './UserUncheckedUpdateWithoutAddedAccessoriesInputSchema';

export const UserUpdateOneWithoutAddedAccessoriesNestedInputSchema: z.ZodType<Prisma.UserUpdateOneWithoutAddedAccessoriesNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutAddedAccessoriesInputSchema), z.lazy(() => UserUncheckedCreateWithoutAddedAccessoriesInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutAddedAccessoriesInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutAddedAccessoriesInputSchema).optional(),
  disconnect: z.union([ z.boolean(),z.lazy(() => UserWhereInputSchema) ]).optional(),
  delete: z.union([ z.boolean(),z.lazy(() => UserWhereInputSchema) ]).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutAddedAccessoriesInputSchema), z.lazy(() => UserUpdateWithoutAddedAccessoriesInputSchema), z.lazy(() => UserUncheckedUpdateWithoutAddedAccessoriesInputSchema) ]).optional(),
});

export default UserUpdateOneWithoutAddedAccessoriesNestedInputSchema;
