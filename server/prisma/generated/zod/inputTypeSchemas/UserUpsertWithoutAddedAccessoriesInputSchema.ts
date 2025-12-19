import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserUpdateWithoutAddedAccessoriesInputSchema } from './UserUpdateWithoutAddedAccessoriesInputSchema';
import { UserUncheckedUpdateWithoutAddedAccessoriesInputSchema } from './UserUncheckedUpdateWithoutAddedAccessoriesInputSchema';
import { UserCreateWithoutAddedAccessoriesInputSchema } from './UserCreateWithoutAddedAccessoriesInputSchema';
import { UserUncheckedCreateWithoutAddedAccessoriesInputSchema } from './UserUncheckedCreateWithoutAddedAccessoriesInputSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';

export const UserUpsertWithoutAddedAccessoriesInputSchema: z.ZodType<Prisma.UserUpsertWithoutAddedAccessoriesInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutAddedAccessoriesInputSchema), z.lazy(() => UserUncheckedUpdateWithoutAddedAccessoriesInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutAddedAccessoriesInputSchema), z.lazy(() => UserUncheckedCreateWithoutAddedAccessoriesInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export default UserUpsertWithoutAddedAccessoriesInputSchema;
