import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserUpdateWithoutReportsFiledInputSchema } from './UserUpdateWithoutReportsFiledInputSchema';
import { UserUncheckedUpdateWithoutReportsFiledInputSchema } from './UserUncheckedUpdateWithoutReportsFiledInputSchema';
import { UserCreateWithoutReportsFiledInputSchema } from './UserCreateWithoutReportsFiledInputSchema';
import { UserUncheckedCreateWithoutReportsFiledInputSchema } from './UserUncheckedCreateWithoutReportsFiledInputSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';

export const UserUpsertWithoutReportsFiledInputSchema: z.ZodType<Prisma.UserUpsertWithoutReportsFiledInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutReportsFiledInputSchema), z.lazy(() => UserUncheckedUpdateWithoutReportsFiledInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutReportsFiledInputSchema), z.lazy(() => UserUncheckedCreateWithoutReportsFiledInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export default UserUpsertWithoutReportsFiledInputSchema;
