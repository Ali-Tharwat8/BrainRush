import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserCreateWithoutReportsReceivedInputSchema } from './UserCreateWithoutReportsReceivedInputSchema';
import { UserUncheckedCreateWithoutReportsReceivedInputSchema } from './UserUncheckedCreateWithoutReportsReceivedInputSchema';

export const UserCreateOrConnectWithoutReportsReceivedInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutReportsReceivedInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutReportsReceivedInputSchema), z.lazy(() => UserUncheckedCreateWithoutReportsReceivedInputSchema) ]),
});

export default UserCreateOrConnectWithoutReportsReceivedInputSchema;
