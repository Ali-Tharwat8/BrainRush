import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutReportsReceivedInputSchema } from './UserCreateWithoutReportsReceivedInputSchema';
import { UserUncheckedCreateWithoutReportsReceivedInputSchema } from './UserUncheckedCreateWithoutReportsReceivedInputSchema';
import { UserCreateOrConnectWithoutReportsReceivedInputSchema } from './UserCreateOrConnectWithoutReportsReceivedInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';

export const UserCreateNestedOneWithoutReportsReceivedInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutReportsReceivedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutReportsReceivedInputSchema), z.lazy(() => UserUncheckedCreateWithoutReportsReceivedInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutReportsReceivedInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export default UserCreateNestedOneWithoutReportsReceivedInputSchema;
