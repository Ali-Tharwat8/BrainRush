import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserUpdateWithoutAddedAchievementsInputSchema } from './UserUpdateWithoutAddedAchievementsInputSchema';
import { UserUncheckedUpdateWithoutAddedAchievementsInputSchema } from './UserUncheckedUpdateWithoutAddedAchievementsInputSchema';

export const UserUpdateToOneWithWhereWithoutAddedAchievementsInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutAddedAchievementsInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutAddedAchievementsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutAddedAchievementsInputSchema) ]),
});

export default UserUpdateToOneWithWhereWithoutAddedAchievementsInputSchema;
