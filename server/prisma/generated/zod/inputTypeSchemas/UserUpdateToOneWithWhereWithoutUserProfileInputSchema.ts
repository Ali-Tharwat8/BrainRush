import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserUpdateWithoutUserProfileInputSchema } from './UserUpdateWithoutUserProfileInputSchema';
import { UserUncheckedUpdateWithoutUserProfileInputSchema } from './UserUncheckedUpdateWithoutUserProfileInputSchema';

export const UserUpdateToOneWithWhereWithoutUserProfileInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutUserProfileInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutUserProfileInputSchema), z.lazy(() => UserUncheckedUpdateWithoutUserProfileInputSchema) ]),
});

export default UserUpdateToOneWithWhereWithoutUserProfileInputSchema;
