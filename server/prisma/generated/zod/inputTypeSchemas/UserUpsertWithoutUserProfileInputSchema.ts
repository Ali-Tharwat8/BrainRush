import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserUpdateWithoutUserProfileInputSchema } from './UserUpdateWithoutUserProfileInputSchema';
import { UserUncheckedUpdateWithoutUserProfileInputSchema } from './UserUncheckedUpdateWithoutUserProfileInputSchema';
import { UserCreateWithoutUserProfileInputSchema } from './UserCreateWithoutUserProfileInputSchema';
import { UserUncheckedCreateWithoutUserProfileInputSchema } from './UserUncheckedCreateWithoutUserProfileInputSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';

export const UserUpsertWithoutUserProfileInputSchema: z.ZodType<Prisma.UserUpsertWithoutUserProfileInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutUserProfileInputSchema), z.lazy(() => UserUncheckedUpdateWithoutUserProfileInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutUserProfileInputSchema), z.lazy(() => UserUncheckedCreateWithoutUserProfileInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export default UserUpsertWithoutUserProfileInputSchema;
