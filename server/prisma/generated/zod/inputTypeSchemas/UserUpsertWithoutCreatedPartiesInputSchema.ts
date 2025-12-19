import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserUpdateWithoutCreatedPartiesInputSchema } from './UserUpdateWithoutCreatedPartiesInputSchema';
import { UserUncheckedUpdateWithoutCreatedPartiesInputSchema } from './UserUncheckedUpdateWithoutCreatedPartiesInputSchema';
import { UserCreateWithoutCreatedPartiesInputSchema } from './UserCreateWithoutCreatedPartiesInputSchema';
import { UserUncheckedCreateWithoutCreatedPartiesInputSchema } from './UserUncheckedCreateWithoutCreatedPartiesInputSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';

export const UserUpsertWithoutCreatedPartiesInputSchema: z.ZodType<Prisma.UserUpsertWithoutCreatedPartiesInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutCreatedPartiesInputSchema), z.lazy(() => UserUncheckedUpdateWithoutCreatedPartiesInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutCreatedPartiesInputSchema), z.lazy(() => UserUncheckedCreateWithoutCreatedPartiesInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export default UserUpsertWithoutCreatedPartiesInputSchema;
