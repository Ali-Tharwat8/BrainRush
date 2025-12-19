import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutRequestsSentInputSchema } from './UserCreateWithoutRequestsSentInputSchema';
import { UserUncheckedCreateWithoutRequestsSentInputSchema } from './UserUncheckedCreateWithoutRequestsSentInputSchema';
import { UserCreateOrConnectWithoutRequestsSentInputSchema } from './UserCreateOrConnectWithoutRequestsSentInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';

export const UserCreateNestedOneWithoutRequestsSentInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutRequestsSentInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutRequestsSentInputSchema), z.lazy(() => UserUncheckedCreateWithoutRequestsSentInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutRequestsSentInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export default UserCreateNestedOneWithoutRequestsSentInputSchema;
