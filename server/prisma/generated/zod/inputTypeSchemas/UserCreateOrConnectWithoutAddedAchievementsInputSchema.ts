import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserCreateWithoutAddedAchievementsInputSchema } from './UserCreateWithoutAddedAchievementsInputSchema';
import { UserUncheckedCreateWithoutAddedAchievementsInputSchema } from './UserUncheckedCreateWithoutAddedAchievementsInputSchema';

export const UserCreateOrConnectWithoutAddedAchievementsInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutAddedAchievementsInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutAddedAchievementsInputSchema), z.lazy(() => UserUncheckedCreateWithoutAddedAchievementsInputSchema) ]),
});

export default UserCreateOrConnectWithoutAddedAchievementsInputSchema;
