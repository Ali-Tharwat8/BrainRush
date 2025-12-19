import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateWithoutFriendsInputSchema } from './UserUpdateWithoutFriendsInputSchema';
import { UserUncheckedUpdateWithoutFriendsInputSchema } from './UserUncheckedUpdateWithoutFriendsInputSchema';

export const UserUpdateWithWhereUniqueWithoutFriendsInputSchema: z.ZodType<Prisma.UserUpdateWithWhereUniqueWithoutFriendsInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => UserUpdateWithoutFriendsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutFriendsInputSchema) ]),
});

export default UserUpdateWithWhereUniqueWithoutFriendsInputSchema;
