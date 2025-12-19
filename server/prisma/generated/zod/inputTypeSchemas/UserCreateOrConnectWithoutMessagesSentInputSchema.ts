import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserCreateWithoutMessagesSentInputSchema } from './UserCreateWithoutMessagesSentInputSchema';
import { UserUncheckedCreateWithoutMessagesSentInputSchema } from './UserUncheckedCreateWithoutMessagesSentInputSchema';

export const UserCreateOrConnectWithoutMessagesSentInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutMessagesSentInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutMessagesSentInputSchema), z.lazy(() => UserUncheckedCreateWithoutMessagesSentInputSchema) ]),
});

export default UserCreateOrConnectWithoutMessagesSentInputSchema;
