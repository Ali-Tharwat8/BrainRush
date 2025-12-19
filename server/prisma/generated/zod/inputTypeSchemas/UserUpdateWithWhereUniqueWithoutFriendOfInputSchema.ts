import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateWithoutFriendOfInputSchema } from './UserUpdateWithoutFriendOfInputSchema';
import { UserUncheckedUpdateWithoutFriendOfInputSchema } from './UserUncheckedUpdateWithoutFriendOfInputSchema';

export const UserUpdateWithWhereUniqueWithoutFriendOfInputSchema: z.ZodType<Prisma.UserUpdateWithWhereUniqueWithoutFriendOfInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => UserUpdateWithoutFriendOfInputSchema), z.lazy(() => UserUncheckedUpdateWithoutFriendOfInputSchema) ]),
});

export default UserUpdateWithWhereUniqueWithoutFriendOfInputSchema;
