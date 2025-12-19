import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserCreateWithoutRequestsSentInputSchema } from './UserCreateWithoutRequestsSentInputSchema';
import { UserUncheckedCreateWithoutRequestsSentInputSchema } from './UserUncheckedCreateWithoutRequestsSentInputSchema';

export const UserCreateOrConnectWithoutRequestsSentInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutRequestsSentInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutRequestsSentInputSchema), z.lazy(() => UserUncheckedCreateWithoutRequestsSentInputSchema) ]),
});

export default UserCreateOrConnectWithoutRequestsSentInputSchema;
