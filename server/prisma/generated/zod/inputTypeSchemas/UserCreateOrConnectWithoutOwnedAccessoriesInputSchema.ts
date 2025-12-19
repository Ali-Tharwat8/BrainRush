import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserCreateWithoutOwnedAccessoriesInputSchema } from './UserCreateWithoutOwnedAccessoriesInputSchema';
import { UserUncheckedCreateWithoutOwnedAccessoriesInputSchema } from './UserUncheckedCreateWithoutOwnedAccessoriesInputSchema';

export const UserCreateOrConnectWithoutOwnedAccessoriesInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutOwnedAccessoriesInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutOwnedAccessoriesInputSchema), z.lazy(() => UserUncheckedCreateWithoutOwnedAccessoriesInputSchema) ]),
});

export default UserCreateOrConnectWithoutOwnedAccessoriesInputSchema;
