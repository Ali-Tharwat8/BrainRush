import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserUpdateWithoutCreatedPartiesInputSchema } from './UserUpdateWithoutCreatedPartiesInputSchema';
import { UserUncheckedUpdateWithoutCreatedPartiesInputSchema } from './UserUncheckedUpdateWithoutCreatedPartiesInputSchema';

export const UserUpdateToOneWithWhereWithoutCreatedPartiesInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutCreatedPartiesInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutCreatedPartiesInputSchema), z.lazy(() => UserUncheckedUpdateWithoutCreatedPartiesInputSchema) ]),
});

export default UserUpdateToOneWithWhereWithoutCreatedPartiesInputSchema;
