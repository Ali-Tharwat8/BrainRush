import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserScalarWhereInputSchema } from './UserScalarWhereInputSchema';
import { UserUpdateManyMutationInputSchema } from './UserUpdateManyMutationInputSchema';
import { UserUncheckedUpdateManyWithoutFriendOfInputSchema } from './UserUncheckedUpdateManyWithoutFriendOfInputSchema';

export const UserUpdateManyWithWhereWithoutFriendOfInputSchema: z.ZodType<Prisma.UserUpdateManyWithWhereWithoutFriendOfInput> = z.strictObject({
  where: z.lazy(() => UserScalarWhereInputSchema),
  data: z.union([ z.lazy(() => UserUpdateManyMutationInputSchema), z.lazy(() => UserUncheckedUpdateManyWithoutFriendOfInputSchema) ]),
});

export default UserUpdateManyWithWhereWithoutFriendOfInputSchema;
