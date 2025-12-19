import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutReportsFiledInputSchema } from './UserCreateWithoutReportsFiledInputSchema';
import { UserUncheckedCreateWithoutReportsFiledInputSchema } from './UserUncheckedCreateWithoutReportsFiledInputSchema';
import { UserCreateOrConnectWithoutReportsFiledInputSchema } from './UserCreateOrConnectWithoutReportsFiledInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';

export const UserCreateNestedOneWithoutReportsFiledInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutReportsFiledInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutReportsFiledInputSchema), z.lazy(() => UserUncheckedCreateWithoutReportsFiledInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutReportsFiledInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export default UserCreateNestedOneWithoutReportsFiledInputSchema;
