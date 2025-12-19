import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutAddedPacksInputSchema } from './UserCreateWithoutAddedPacksInputSchema';
import { UserUncheckedCreateWithoutAddedPacksInputSchema } from './UserUncheckedCreateWithoutAddedPacksInputSchema';
import { UserCreateOrConnectWithoutAddedPacksInputSchema } from './UserCreateOrConnectWithoutAddedPacksInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';

export const UserCreateNestedOneWithoutAddedPacksInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutAddedPacksInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutAddedPacksInputSchema), z.lazy(() => UserUncheckedCreateWithoutAddedPacksInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutAddedPacksInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export default UserCreateNestedOneWithoutAddedPacksInputSchema;
