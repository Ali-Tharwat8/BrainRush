import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateWithoutOwnedAccessoriesInputSchema } from './UserUpdateWithoutOwnedAccessoriesInputSchema';
import { UserUncheckedUpdateWithoutOwnedAccessoriesInputSchema } from './UserUncheckedUpdateWithoutOwnedAccessoriesInputSchema';

export const UserUpdateWithWhereUniqueWithoutOwnedAccessoriesInputSchema: z.ZodType<Prisma.UserUpdateWithWhereUniqueWithoutOwnedAccessoriesInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => UserUpdateWithoutOwnedAccessoriesInputSchema), z.lazy(() => UserUncheckedUpdateWithoutOwnedAccessoriesInputSchema) ]),
});

export default UserUpdateWithWhereUniqueWithoutOwnedAccessoriesInputSchema;
