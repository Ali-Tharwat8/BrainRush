import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutAchievementsInputSchema } from './UserCreateWithoutAchievementsInputSchema';
import { UserUncheckedCreateWithoutAchievementsInputSchema } from './UserUncheckedCreateWithoutAchievementsInputSchema';
import { UserCreateOrConnectWithoutAchievementsInputSchema } from './UserCreateOrConnectWithoutAchievementsInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';

export const UserUncheckedCreateNestedManyWithoutAchievementsInputSchema: z.ZodType<Prisma.UserUncheckedCreateNestedManyWithoutAchievementsInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutAchievementsInputSchema), z.lazy(() => UserCreateWithoutAchievementsInputSchema).array(), z.lazy(() => UserUncheckedCreateWithoutAchievementsInputSchema), z.lazy(() => UserUncheckedCreateWithoutAchievementsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => UserCreateOrConnectWithoutAchievementsInputSchema), z.lazy(() => UserCreateOrConnectWithoutAchievementsInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
});

export default UserUncheckedCreateNestedManyWithoutAchievementsInputSchema;
