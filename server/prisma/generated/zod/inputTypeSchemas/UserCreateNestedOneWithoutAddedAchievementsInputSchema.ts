import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutAddedAchievementsInputSchema } from './UserCreateWithoutAddedAchievementsInputSchema';
import { UserUncheckedCreateWithoutAddedAchievementsInputSchema } from './UserUncheckedCreateWithoutAddedAchievementsInputSchema';
import { UserCreateOrConnectWithoutAddedAchievementsInputSchema } from './UserCreateOrConnectWithoutAddedAchievementsInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';

export const UserCreateNestedOneWithoutAddedAchievementsInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutAddedAchievementsInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutAddedAchievementsInputSchema), z.lazy(() => UserUncheckedCreateWithoutAddedAchievementsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutAddedAchievementsInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export default UserCreateNestedOneWithoutAddedAchievementsInputSchema;
