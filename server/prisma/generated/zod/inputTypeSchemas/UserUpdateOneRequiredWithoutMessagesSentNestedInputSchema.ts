import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutMessagesSentInputSchema } from './UserCreateWithoutMessagesSentInputSchema';
import { UserUncheckedCreateWithoutMessagesSentInputSchema } from './UserUncheckedCreateWithoutMessagesSentInputSchema';
import { UserCreateOrConnectWithoutMessagesSentInputSchema } from './UserCreateOrConnectWithoutMessagesSentInputSchema';
import { UserUpsertWithoutMessagesSentInputSchema } from './UserUpsertWithoutMessagesSentInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateToOneWithWhereWithoutMessagesSentInputSchema } from './UserUpdateToOneWithWhereWithoutMessagesSentInputSchema';
import { UserUpdateWithoutMessagesSentInputSchema } from './UserUpdateWithoutMessagesSentInputSchema';
import { UserUncheckedUpdateWithoutMessagesSentInputSchema } from './UserUncheckedUpdateWithoutMessagesSentInputSchema';

export const UserUpdateOneRequiredWithoutMessagesSentNestedInputSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutMessagesSentNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutMessagesSentInputSchema), z.lazy(() => UserUncheckedCreateWithoutMessagesSentInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutMessagesSentInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutMessagesSentInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutMessagesSentInputSchema), z.lazy(() => UserUpdateWithoutMessagesSentInputSchema), z.lazy(() => UserUncheckedUpdateWithoutMessagesSentInputSchema) ]).optional(),
});

export default UserUpdateOneRequiredWithoutMessagesSentNestedInputSchema;
