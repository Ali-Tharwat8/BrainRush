import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateWithoutFriendsInputSchema } from './UserUpdateWithoutFriendsInputSchema';
import { UserUncheckedUpdateWithoutFriendsInputSchema } from './UserUncheckedUpdateWithoutFriendsInputSchema';
import { UserCreateWithoutFriendsInputSchema } from './UserCreateWithoutFriendsInputSchema';
import { UserUncheckedCreateWithoutFriendsInputSchema } from './UserUncheckedCreateWithoutFriendsInputSchema';

export const UserUpsertWithWhereUniqueWithoutFriendsInputSchema: z.ZodType<Prisma.UserUpsertWithWhereUniqueWithoutFriendsInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => UserUpdateWithoutFriendsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutFriendsInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutFriendsInputSchema), z.lazy(() => UserUncheckedCreateWithoutFriendsInputSchema) ]),
});

export default UserUpsertWithWhereUniqueWithoutFriendsInputSchema;
