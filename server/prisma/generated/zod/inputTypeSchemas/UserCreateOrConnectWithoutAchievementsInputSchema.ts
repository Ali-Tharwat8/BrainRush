import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserCreateWithoutAchievementsInputSchema } from './UserCreateWithoutAchievementsInputSchema';
import { UserUncheckedCreateWithoutAchievementsInputSchema } from './UserUncheckedCreateWithoutAchievementsInputSchema';

export const UserCreateOrConnectWithoutAchievementsInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutAchievementsInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutAchievementsInputSchema), z.lazy(() => UserUncheckedCreateWithoutAchievementsInputSchema) ]),
});

export default UserCreateOrConnectWithoutAchievementsInputSchema;
