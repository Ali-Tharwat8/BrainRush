import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateWithoutFriendOfInputSchema } from './UserUpdateWithoutFriendOfInputSchema';
import { UserUncheckedUpdateWithoutFriendOfInputSchema } from './UserUncheckedUpdateWithoutFriendOfInputSchema';
import { UserCreateWithoutFriendOfInputSchema } from './UserCreateWithoutFriendOfInputSchema';
import { UserUncheckedCreateWithoutFriendOfInputSchema } from './UserUncheckedCreateWithoutFriendOfInputSchema';

export const UserUpsertWithWhereUniqueWithoutFriendOfInputSchema: z.ZodType<Prisma.UserUpsertWithWhereUniqueWithoutFriendOfInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => UserUpdateWithoutFriendOfInputSchema), z.lazy(() => UserUncheckedUpdateWithoutFriendOfInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutFriendOfInputSchema), z.lazy(() => UserUncheckedCreateWithoutFriendOfInputSchema) ]),
});

export default UserUpsertWithWhereUniqueWithoutFriendOfInputSchema;
