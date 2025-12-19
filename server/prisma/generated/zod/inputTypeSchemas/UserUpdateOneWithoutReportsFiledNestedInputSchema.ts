import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutReportsFiledInputSchema } from './UserCreateWithoutReportsFiledInputSchema';
import { UserUncheckedCreateWithoutReportsFiledInputSchema } from './UserUncheckedCreateWithoutReportsFiledInputSchema';
import { UserCreateOrConnectWithoutReportsFiledInputSchema } from './UserCreateOrConnectWithoutReportsFiledInputSchema';
import { UserUpsertWithoutReportsFiledInputSchema } from './UserUpsertWithoutReportsFiledInputSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateToOneWithWhereWithoutReportsFiledInputSchema } from './UserUpdateToOneWithWhereWithoutReportsFiledInputSchema';
import { UserUpdateWithoutReportsFiledInputSchema } from './UserUpdateWithoutReportsFiledInputSchema';
import { UserUncheckedUpdateWithoutReportsFiledInputSchema } from './UserUncheckedUpdateWithoutReportsFiledInputSchema';

export const UserUpdateOneWithoutReportsFiledNestedInputSchema: z.ZodType<Prisma.UserUpdateOneWithoutReportsFiledNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutReportsFiledInputSchema), z.lazy(() => UserUncheckedCreateWithoutReportsFiledInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutReportsFiledInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutReportsFiledInputSchema).optional(),
  disconnect: z.union([ z.boolean(),z.lazy(() => UserWhereInputSchema) ]).optional(),
  delete: z.union([ z.boolean(),z.lazy(() => UserWhereInputSchema) ]).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutReportsFiledInputSchema), z.lazy(() => UserUpdateWithoutReportsFiledInputSchema), z.lazy(() => UserUncheckedUpdateWithoutReportsFiledInputSchema) ]).optional(),
});

export default UserUpdateOneWithoutReportsFiledNestedInputSchema;
