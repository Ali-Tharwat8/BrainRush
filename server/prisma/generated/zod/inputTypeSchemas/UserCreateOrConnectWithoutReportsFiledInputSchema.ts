import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserCreateWithoutReportsFiledInputSchema } from './UserCreateWithoutReportsFiledInputSchema';
import { UserUncheckedCreateWithoutReportsFiledInputSchema } from './UserUncheckedCreateWithoutReportsFiledInputSchema';

export const UserCreateOrConnectWithoutReportsFiledInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutReportsFiledInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutReportsFiledInputSchema), z.lazy(() => UserUncheckedCreateWithoutReportsFiledInputSchema) ]),
});

export default UserCreateOrConnectWithoutReportsFiledInputSchema;
