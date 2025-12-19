import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutCreatedPartiesInputSchema } from './UserCreateWithoutCreatedPartiesInputSchema';
import { UserUncheckedCreateWithoutCreatedPartiesInputSchema } from './UserUncheckedCreateWithoutCreatedPartiesInputSchema';
import { UserCreateOrConnectWithoutCreatedPartiesInputSchema } from './UserCreateOrConnectWithoutCreatedPartiesInputSchema';
import { UserUpsertWithoutCreatedPartiesInputSchema } from './UserUpsertWithoutCreatedPartiesInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateToOneWithWhereWithoutCreatedPartiesInputSchema } from './UserUpdateToOneWithWhereWithoutCreatedPartiesInputSchema';
import { UserUpdateWithoutCreatedPartiesInputSchema } from './UserUpdateWithoutCreatedPartiesInputSchema';
import { UserUncheckedUpdateWithoutCreatedPartiesInputSchema } from './UserUncheckedUpdateWithoutCreatedPartiesInputSchema';

export const UserUpdateOneRequiredWithoutCreatedPartiesNestedInputSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutCreatedPartiesNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutCreatedPartiesInputSchema), z.lazy(() => UserUncheckedCreateWithoutCreatedPartiesInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutCreatedPartiesInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutCreatedPartiesInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutCreatedPartiesInputSchema), z.lazy(() => UserUpdateWithoutCreatedPartiesInputSchema), z.lazy(() => UserUncheckedUpdateWithoutCreatedPartiesInputSchema) ]).optional(),
});

export default UserUpdateOneRequiredWithoutCreatedPartiesNestedInputSchema;
