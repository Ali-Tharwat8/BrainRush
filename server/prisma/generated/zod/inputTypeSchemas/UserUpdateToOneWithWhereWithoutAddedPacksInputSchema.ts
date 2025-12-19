import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserUpdateWithoutAddedPacksInputSchema } from './UserUpdateWithoutAddedPacksInputSchema';
import { UserUncheckedUpdateWithoutAddedPacksInputSchema } from './UserUncheckedUpdateWithoutAddedPacksInputSchema';

export const UserUpdateToOneWithWhereWithoutAddedPacksInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutAddedPacksInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutAddedPacksInputSchema), z.lazy(() => UserUncheckedUpdateWithoutAddedPacksInputSchema) ]),
});

export default UserUpdateToOneWithWhereWithoutAddedPacksInputSchema;
