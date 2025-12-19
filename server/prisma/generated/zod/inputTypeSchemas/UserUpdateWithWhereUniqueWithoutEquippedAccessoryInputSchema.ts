import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateWithoutEquippedAccessoryInputSchema } from './UserUpdateWithoutEquippedAccessoryInputSchema';
import { UserUncheckedUpdateWithoutEquippedAccessoryInputSchema } from './UserUncheckedUpdateWithoutEquippedAccessoryInputSchema';

export const UserUpdateWithWhereUniqueWithoutEquippedAccessoryInputSchema: z.ZodType<Prisma.UserUpdateWithWhereUniqueWithoutEquippedAccessoryInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => UserUpdateWithoutEquippedAccessoryInputSchema), z.lazy(() => UserUncheckedUpdateWithoutEquippedAccessoryInputSchema) ]),
});

export default UserUpdateWithWhereUniqueWithoutEquippedAccessoryInputSchema;
