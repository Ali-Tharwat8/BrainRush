import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserScalarWhereInputSchema } from './UserScalarWhereInputSchema';
import { UserUpdateManyMutationInputSchema } from './UserUpdateManyMutationInputSchema';
import { UserUncheckedUpdateManyWithoutEquippedAccessoryInputSchema } from './UserUncheckedUpdateManyWithoutEquippedAccessoryInputSchema';

export const UserUpdateManyWithWhereWithoutEquippedAccessoryInputSchema: z.ZodType<Prisma.UserUpdateManyWithWhereWithoutEquippedAccessoryInput> = z.strictObject({
  where: z.lazy(() => UserScalarWhereInputSchema),
  data: z.union([ z.lazy(() => UserUpdateManyMutationInputSchema), z.lazy(() => UserUncheckedUpdateManyWithoutEquippedAccessoryInputSchema) ]),
});

export default UserUpdateManyWithWhereWithoutEquippedAccessoryInputSchema;
