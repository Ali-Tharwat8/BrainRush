import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutOwnedAccessoriesInputSchema } from './UserCreateWithoutOwnedAccessoriesInputSchema';
import { UserUncheckedCreateWithoutOwnedAccessoriesInputSchema } from './UserUncheckedCreateWithoutOwnedAccessoriesInputSchema';
import { UserCreateOrConnectWithoutOwnedAccessoriesInputSchema } from './UserCreateOrConnectWithoutOwnedAccessoriesInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';

export const UserUncheckedCreateNestedManyWithoutOwnedAccessoriesInputSchema: z.ZodType<Prisma.UserUncheckedCreateNestedManyWithoutOwnedAccessoriesInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutOwnedAccessoriesInputSchema), z.lazy(() => UserCreateWithoutOwnedAccessoriesInputSchema).array(), z.lazy(() => UserUncheckedCreateWithoutOwnedAccessoriesInputSchema), z.lazy(() => UserUncheckedCreateWithoutOwnedAccessoriesInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => UserCreateOrConnectWithoutOwnedAccessoriesInputSchema), z.lazy(() => UserCreateOrConnectWithoutOwnedAccessoriesInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
});

export default UserUncheckedCreateNestedManyWithoutOwnedAccessoriesInputSchema;
