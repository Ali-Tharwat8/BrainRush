import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserUpdateWithoutAddedAccessoriesInputSchema } from './UserUpdateWithoutAddedAccessoriesInputSchema';
import { UserUncheckedUpdateWithoutAddedAccessoriesInputSchema } from './UserUncheckedUpdateWithoutAddedAccessoriesInputSchema';

export const UserUpdateToOneWithWhereWithoutAddedAccessoriesInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutAddedAccessoriesInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutAddedAccessoriesInputSchema), z.lazy(() => UserUncheckedUpdateWithoutAddedAccessoriesInputSchema) ]),
});

export default UserUpdateToOneWithWhereWithoutAddedAccessoriesInputSchema;
