import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserUpdateWithoutAddedAchievementsInputSchema } from './UserUpdateWithoutAddedAchievementsInputSchema';
import { UserUncheckedUpdateWithoutAddedAchievementsInputSchema } from './UserUncheckedUpdateWithoutAddedAchievementsInputSchema';
import { UserCreateWithoutAddedAchievementsInputSchema } from './UserCreateWithoutAddedAchievementsInputSchema';
import { UserUncheckedCreateWithoutAddedAchievementsInputSchema } from './UserUncheckedCreateWithoutAddedAchievementsInputSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';

export const UserUpsertWithoutAddedAchievementsInputSchema: z.ZodType<Prisma.UserUpsertWithoutAddedAchievementsInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutAddedAchievementsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutAddedAchievementsInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutAddedAchievementsInputSchema), z.lazy(() => UserUncheckedCreateWithoutAddedAchievementsInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export default UserUpsertWithoutAddedAchievementsInputSchema;
