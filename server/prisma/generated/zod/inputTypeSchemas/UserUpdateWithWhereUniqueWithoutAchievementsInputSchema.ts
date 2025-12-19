import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateWithoutAchievementsInputSchema } from './UserUpdateWithoutAchievementsInputSchema';
import { UserUncheckedUpdateWithoutAchievementsInputSchema } from './UserUncheckedUpdateWithoutAchievementsInputSchema';

export const UserUpdateWithWhereUniqueWithoutAchievementsInputSchema: z.ZodType<Prisma.UserUpdateWithWhereUniqueWithoutAchievementsInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => UserUpdateWithoutAchievementsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutAchievementsInputSchema) ]),
});

export default UserUpdateWithWhereUniqueWithoutAchievementsInputSchema;
