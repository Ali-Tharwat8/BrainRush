import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateWithoutAchievementsInputSchema } from './UserUpdateWithoutAchievementsInputSchema';
import { UserUncheckedUpdateWithoutAchievementsInputSchema } from './UserUncheckedUpdateWithoutAchievementsInputSchema';
import { UserCreateWithoutAchievementsInputSchema } from './UserCreateWithoutAchievementsInputSchema';
import { UserUncheckedCreateWithoutAchievementsInputSchema } from './UserUncheckedCreateWithoutAchievementsInputSchema';

export const UserUpsertWithWhereUniqueWithoutAchievementsInputSchema: z.ZodType<Prisma.UserUpsertWithWhereUniqueWithoutAchievementsInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => UserUpdateWithoutAchievementsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutAchievementsInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutAchievementsInputSchema), z.lazy(() => UserUncheckedCreateWithoutAchievementsInputSchema) ]),
});

export default UserUpsertWithWhereUniqueWithoutAchievementsInputSchema;
