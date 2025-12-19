import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutAddedPacksInputSchema } from './UserCreateWithoutAddedPacksInputSchema';
import { UserUncheckedCreateWithoutAddedPacksInputSchema } from './UserUncheckedCreateWithoutAddedPacksInputSchema';
import { UserCreateOrConnectWithoutAddedPacksInputSchema } from './UserCreateOrConnectWithoutAddedPacksInputSchema';
import { UserUpsertWithoutAddedPacksInputSchema } from './UserUpsertWithoutAddedPacksInputSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateToOneWithWhereWithoutAddedPacksInputSchema } from './UserUpdateToOneWithWhereWithoutAddedPacksInputSchema';
import { UserUpdateWithoutAddedPacksInputSchema } from './UserUpdateWithoutAddedPacksInputSchema';
import { UserUncheckedUpdateWithoutAddedPacksInputSchema } from './UserUncheckedUpdateWithoutAddedPacksInputSchema';

export const UserUpdateOneWithoutAddedPacksNestedInputSchema: z.ZodType<Prisma.UserUpdateOneWithoutAddedPacksNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutAddedPacksInputSchema), z.lazy(() => UserUncheckedCreateWithoutAddedPacksInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutAddedPacksInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutAddedPacksInputSchema).optional(),
  disconnect: z.union([ z.boolean(),z.lazy(() => UserWhereInputSchema) ]).optional(),
  delete: z.union([ z.boolean(),z.lazy(() => UserWhereInputSchema) ]).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutAddedPacksInputSchema), z.lazy(() => UserUpdateWithoutAddedPacksInputSchema), z.lazy(() => UserUncheckedUpdateWithoutAddedPacksInputSchema) ]).optional(),
});

export default UserUpdateOneWithoutAddedPacksNestedInputSchema;
