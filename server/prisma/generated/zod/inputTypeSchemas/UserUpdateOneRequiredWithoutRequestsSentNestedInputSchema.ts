import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutRequestsSentInputSchema } from './UserCreateWithoutRequestsSentInputSchema';
import { UserUncheckedCreateWithoutRequestsSentInputSchema } from './UserUncheckedCreateWithoutRequestsSentInputSchema';
import { UserCreateOrConnectWithoutRequestsSentInputSchema } from './UserCreateOrConnectWithoutRequestsSentInputSchema';
import { UserUpsertWithoutRequestsSentInputSchema } from './UserUpsertWithoutRequestsSentInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateToOneWithWhereWithoutRequestsSentInputSchema } from './UserUpdateToOneWithWhereWithoutRequestsSentInputSchema';
import { UserUpdateWithoutRequestsSentInputSchema } from './UserUpdateWithoutRequestsSentInputSchema';
import { UserUncheckedUpdateWithoutRequestsSentInputSchema } from './UserUncheckedUpdateWithoutRequestsSentInputSchema';

export const UserUpdateOneRequiredWithoutRequestsSentNestedInputSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutRequestsSentNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutRequestsSentInputSchema), z.lazy(() => UserUncheckedCreateWithoutRequestsSentInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutRequestsSentInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutRequestsSentInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutRequestsSentInputSchema), z.lazy(() => UserUpdateWithoutRequestsSentInputSchema), z.lazy(() => UserUncheckedUpdateWithoutRequestsSentInputSchema) ]).optional(),
});

export default UserUpdateOneRequiredWithoutRequestsSentNestedInputSchema;
