import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutCreatedPartiesInputSchema } from './UserCreateWithoutCreatedPartiesInputSchema';
import { UserUncheckedCreateWithoutCreatedPartiesInputSchema } from './UserUncheckedCreateWithoutCreatedPartiesInputSchema';
import { UserCreateOrConnectWithoutCreatedPartiesInputSchema } from './UserCreateOrConnectWithoutCreatedPartiesInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';

export const UserCreateNestedOneWithoutCreatedPartiesInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutCreatedPartiesInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutCreatedPartiesInputSchema), z.lazy(() => UserUncheckedCreateWithoutCreatedPartiesInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutCreatedPartiesInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export default UserCreateNestedOneWithoutCreatedPartiesInputSchema;
