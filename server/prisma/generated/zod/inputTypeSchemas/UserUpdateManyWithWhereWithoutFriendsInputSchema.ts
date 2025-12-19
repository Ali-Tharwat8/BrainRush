import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserScalarWhereInputSchema } from './UserScalarWhereInputSchema';
import { UserUpdateManyMutationInputSchema } from './UserUpdateManyMutationInputSchema';
import { UserUncheckedUpdateManyWithoutFriendsInputSchema } from './UserUncheckedUpdateManyWithoutFriendsInputSchema';

export const UserUpdateManyWithWhereWithoutFriendsInputSchema: z.ZodType<Prisma.UserUpdateManyWithWhereWithoutFriendsInput> = z.strictObject({
  where: z.lazy(() => UserScalarWhereInputSchema),
  data: z.union([ z.lazy(() => UserUpdateManyMutationInputSchema), z.lazy(() => UserUncheckedUpdateManyWithoutFriendsInputSchema) ]),
});

export default UserUpdateManyWithWhereWithoutFriendsInputSchema;
