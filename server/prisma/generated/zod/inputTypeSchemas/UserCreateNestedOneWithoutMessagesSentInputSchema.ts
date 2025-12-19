import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutMessagesSentInputSchema } from './UserCreateWithoutMessagesSentInputSchema';
import { UserUncheckedCreateWithoutMessagesSentInputSchema } from './UserUncheckedCreateWithoutMessagesSentInputSchema';
import { UserCreateOrConnectWithoutMessagesSentInputSchema } from './UserCreateOrConnectWithoutMessagesSentInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';

export const UserCreateNestedOneWithoutMessagesSentInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutMessagesSentInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutMessagesSentInputSchema), z.lazy(() => UserUncheckedCreateWithoutMessagesSentInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutMessagesSentInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export default UserCreateNestedOneWithoutMessagesSentInputSchema;
