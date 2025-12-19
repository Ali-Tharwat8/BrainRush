import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutUserProfileInputSchema } from './UserCreateWithoutUserProfileInputSchema';
import { UserUncheckedCreateWithoutUserProfileInputSchema } from './UserUncheckedCreateWithoutUserProfileInputSchema';
import { UserCreateOrConnectWithoutUserProfileInputSchema } from './UserCreateOrConnectWithoutUserProfileInputSchema';
import { UserUpsertWithoutUserProfileInputSchema } from './UserUpsertWithoutUserProfileInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateToOneWithWhereWithoutUserProfileInputSchema } from './UserUpdateToOneWithWhereWithoutUserProfileInputSchema';
import { UserUpdateWithoutUserProfileInputSchema } from './UserUpdateWithoutUserProfileInputSchema';
import { UserUncheckedUpdateWithoutUserProfileInputSchema } from './UserUncheckedUpdateWithoutUserProfileInputSchema';

export const UserUpdateOneRequiredWithoutUserProfileNestedInputSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutUserProfileNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutUserProfileInputSchema), z.lazy(() => UserUncheckedCreateWithoutUserProfileInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutUserProfileInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutUserProfileInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutUserProfileInputSchema), z.lazy(() => UserUpdateWithoutUserProfileInputSchema), z.lazy(() => UserUncheckedUpdateWithoutUserProfileInputSchema) ]).optional(),
});

export default UserUpdateOneRequiredWithoutUserProfileNestedInputSchema;
