import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateWithoutEquippedAccessoryInputSchema } from './UserUpdateWithoutEquippedAccessoryInputSchema';
import { UserUncheckedUpdateWithoutEquippedAccessoryInputSchema } from './UserUncheckedUpdateWithoutEquippedAccessoryInputSchema';
import { UserCreateWithoutEquippedAccessoryInputSchema } from './UserCreateWithoutEquippedAccessoryInputSchema';
import { UserUncheckedCreateWithoutEquippedAccessoryInputSchema } from './UserUncheckedCreateWithoutEquippedAccessoryInputSchema';

export const UserUpsertWithWhereUniqueWithoutEquippedAccessoryInputSchema: z.ZodType<Prisma.UserUpsertWithWhereUniqueWithoutEquippedAccessoryInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => UserUpdateWithoutEquippedAccessoryInputSchema), z.lazy(() => UserUncheckedUpdateWithoutEquippedAccessoryInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutEquippedAccessoryInputSchema), z.lazy(() => UserUncheckedCreateWithoutEquippedAccessoryInputSchema) ]),
});

export default UserUpsertWithWhereUniqueWithoutEquippedAccessoryInputSchema;
