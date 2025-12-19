import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserUpdateWithoutAddedPacksInputSchema } from './UserUpdateWithoutAddedPacksInputSchema';
import { UserUncheckedUpdateWithoutAddedPacksInputSchema } from './UserUncheckedUpdateWithoutAddedPacksInputSchema';
import { UserCreateWithoutAddedPacksInputSchema } from './UserCreateWithoutAddedPacksInputSchema';
import { UserUncheckedCreateWithoutAddedPacksInputSchema } from './UserUncheckedCreateWithoutAddedPacksInputSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';

export const UserUpsertWithoutAddedPacksInputSchema: z.ZodType<Prisma.UserUpsertWithoutAddedPacksInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutAddedPacksInputSchema), z.lazy(() => UserUncheckedUpdateWithoutAddedPacksInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutAddedPacksInputSchema), z.lazy(() => UserUncheckedCreateWithoutAddedPacksInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export default UserUpsertWithoutAddedPacksInputSchema;
