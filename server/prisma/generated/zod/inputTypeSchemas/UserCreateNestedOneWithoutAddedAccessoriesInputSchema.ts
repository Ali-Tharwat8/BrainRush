import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutAddedAccessoriesInputSchema } from './UserCreateWithoutAddedAccessoriesInputSchema';
import { UserUncheckedCreateWithoutAddedAccessoriesInputSchema } from './UserUncheckedCreateWithoutAddedAccessoriesInputSchema';
import { UserCreateOrConnectWithoutAddedAccessoriesInputSchema } from './UserCreateOrConnectWithoutAddedAccessoriesInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';

export const UserCreateNestedOneWithoutAddedAccessoriesInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutAddedAccessoriesInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutAddedAccessoriesInputSchema), z.lazy(() => UserUncheckedCreateWithoutAddedAccessoriesInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutAddedAccessoriesInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export default UserCreateNestedOneWithoutAddedAccessoriesInputSchema;
