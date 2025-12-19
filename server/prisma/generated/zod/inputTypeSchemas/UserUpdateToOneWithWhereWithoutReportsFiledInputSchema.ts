import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserUpdateWithoutReportsFiledInputSchema } from './UserUpdateWithoutReportsFiledInputSchema';
import { UserUncheckedUpdateWithoutReportsFiledInputSchema } from './UserUncheckedUpdateWithoutReportsFiledInputSchema';

export const UserUpdateToOneWithWhereWithoutReportsFiledInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutReportsFiledInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutReportsFiledInputSchema), z.lazy(() => UserUncheckedUpdateWithoutReportsFiledInputSchema) ]),
});

export default UserUpdateToOneWithWhereWithoutReportsFiledInputSchema;
