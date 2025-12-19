import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutAddedAchievementsInputSchema } from './UserCreateWithoutAddedAchievementsInputSchema';
import { UserUncheckedCreateWithoutAddedAchievementsInputSchema } from './UserUncheckedCreateWithoutAddedAchievementsInputSchema';
import { UserCreateOrConnectWithoutAddedAchievementsInputSchema } from './UserCreateOrConnectWithoutAddedAchievementsInputSchema';
import { UserUpsertWithoutAddedAchievementsInputSchema } from './UserUpsertWithoutAddedAchievementsInputSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateToOneWithWhereWithoutAddedAchievementsInputSchema } from './UserUpdateToOneWithWhereWithoutAddedAchievementsInputSchema';
import { UserUpdateWithoutAddedAchievementsInputSchema } from './UserUpdateWithoutAddedAchievementsInputSchema';
import { UserUncheckedUpdateWithoutAddedAchievementsInputSchema } from './UserUncheckedUpdateWithoutAddedAchievementsInputSchema';

export const UserUpdateOneWithoutAddedAchievementsNestedInputSchema: z.ZodType<Prisma.UserUpdateOneWithoutAddedAchievementsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutAddedAchievementsInputSchema), z.lazy(() => UserUncheckedCreateWithoutAddedAchievementsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutAddedAchievementsInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutAddedAchievementsInputSchema).optional(),
  disconnect: z.union([ z.boolean(),z.lazy(() => UserWhereInputSchema) ]).optional(),
  delete: z.union([ z.boolean(),z.lazy(() => UserWhereInputSchema) ]).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutAddedAchievementsInputSchema), z.lazy(() => UserUpdateWithoutAddedAchievementsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutAddedAchievementsInputSchema) ]).optional(),
});

export default UserUpdateOneWithoutAddedAchievementsNestedInputSchema;
