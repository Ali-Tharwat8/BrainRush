import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserScalarWhereInputSchema } from './UserScalarWhereInputSchema';
import { UserUpdateManyMutationInputSchema } from './UserUpdateManyMutationInputSchema';
import { UserUncheckedUpdateManyWithoutOwnedAccessoriesInputSchema } from './UserUncheckedUpdateManyWithoutOwnedAccessoriesInputSchema';

export const UserUpdateManyWithWhereWithoutOwnedAccessoriesInputSchema: z.ZodType<Prisma.UserUpdateManyWithWhereWithoutOwnedAccessoriesInput> = z.strictObject({
  where: z.lazy(() => UserScalarWhereInputSchema),
  data: z.union([ z.lazy(() => UserUpdateManyMutationInputSchema), z.lazy(() => UserUncheckedUpdateManyWithoutOwnedAccessoriesInputSchema) ]),
});

export default UserUpdateManyWithWhereWithoutOwnedAccessoriesInputSchema;
