import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateWithoutOwnedAccessoriesInputSchema } from './UserUpdateWithoutOwnedAccessoriesInputSchema';
import { UserUncheckedUpdateWithoutOwnedAccessoriesInputSchema } from './UserUncheckedUpdateWithoutOwnedAccessoriesInputSchema';
import { UserCreateWithoutOwnedAccessoriesInputSchema } from './UserCreateWithoutOwnedAccessoriesInputSchema';
import { UserUncheckedCreateWithoutOwnedAccessoriesInputSchema } from './UserUncheckedCreateWithoutOwnedAccessoriesInputSchema';

export const UserUpsertWithWhereUniqueWithoutOwnedAccessoriesInputSchema: z.ZodType<Prisma.UserUpsertWithWhereUniqueWithoutOwnedAccessoriesInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => UserUpdateWithoutOwnedAccessoriesInputSchema), z.lazy(() => UserUncheckedUpdateWithoutOwnedAccessoriesInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutOwnedAccessoriesInputSchema), z.lazy(() => UserUncheckedCreateWithoutOwnedAccessoriesInputSchema) ]),
});

export default UserUpsertWithWhereUniqueWithoutOwnedAccessoriesInputSchema;
