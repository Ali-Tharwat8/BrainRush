import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserScalarWhereInputSchema } from './UserScalarWhereInputSchema';
import { UserUpdateManyMutationInputSchema } from './UserUpdateManyMutationInputSchema';
import { UserUncheckedUpdateManyWithoutAchievementsInputSchema } from './UserUncheckedUpdateManyWithoutAchievementsInputSchema';

export const UserUpdateManyWithWhereWithoutAchievementsInputSchema: z.ZodType<Prisma.UserUpdateManyWithWhereWithoutAchievementsInput> = z.strictObject({
  where: z.lazy(() => UserScalarWhereInputSchema),
  data: z.union([ z.lazy(() => UserUpdateManyMutationInputSchema), z.lazy(() => UserUncheckedUpdateManyWithoutAchievementsInputSchema) ]),
});

export default UserUpdateManyWithWhereWithoutAchievementsInputSchema;
