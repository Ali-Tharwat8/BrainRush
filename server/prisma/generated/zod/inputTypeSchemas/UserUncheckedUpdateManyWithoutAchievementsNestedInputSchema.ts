import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutAchievementsInputSchema } from './UserCreateWithoutAchievementsInputSchema';
import { UserUncheckedCreateWithoutAchievementsInputSchema } from './UserUncheckedCreateWithoutAchievementsInputSchema';
import { UserCreateOrConnectWithoutAchievementsInputSchema } from './UserCreateOrConnectWithoutAchievementsInputSchema';
import { UserUpsertWithWhereUniqueWithoutAchievementsInputSchema } from './UserUpsertWithWhereUniqueWithoutAchievementsInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateWithWhereUniqueWithoutAchievementsInputSchema } from './UserUpdateWithWhereUniqueWithoutAchievementsInputSchema';
import { UserUpdateManyWithWhereWithoutAchievementsInputSchema } from './UserUpdateManyWithWhereWithoutAchievementsInputSchema';
import { UserScalarWhereInputSchema } from './UserScalarWhereInputSchema';

export const UserUncheckedUpdateManyWithoutAchievementsNestedInputSchema: z.ZodType<Prisma.UserUncheckedUpdateManyWithoutAchievementsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutAchievementsInputSchema), z.lazy(() => UserCreateWithoutAchievementsInputSchema).array(), z.lazy(() => UserUncheckedCreateWithoutAchievementsInputSchema), z.lazy(() => UserUncheckedCreateWithoutAchievementsInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => UserCreateOrConnectWithoutAchievementsInputSchema), z.lazy(() => UserCreateOrConnectWithoutAchievementsInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => UserUpsertWithWhereUniqueWithoutAchievementsInputSchema), z.lazy(() => UserUpsertWithWhereUniqueWithoutAchievementsInputSchema).array() ]).optional(),
  set: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => UserUpdateWithWhereUniqueWithoutAchievementsInputSchema), z.lazy(() => UserUpdateWithWhereUniqueWithoutAchievementsInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => UserUpdateManyWithWhereWithoutAchievementsInputSchema), z.lazy(() => UserUpdateManyWithWhereWithoutAchievementsInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => UserScalarWhereInputSchema), z.lazy(() => UserScalarWhereInputSchema).array() ]).optional(),
});

export default UserUncheckedUpdateManyWithoutAchievementsNestedInputSchema;
