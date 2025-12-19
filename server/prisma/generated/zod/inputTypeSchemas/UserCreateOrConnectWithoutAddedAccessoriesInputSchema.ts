import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserCreateWithoutAddedAccessoriesInputSchema } from './UserCreateWithoutAddedAccessoriesInputSchema';
import { UserUncheckedCreateWithoutAddedAccessoriesInputSchema } from './UserUncheckedCreateWithoutAddedAccessoriesInputSchema';

export const UserCreateOrConnectWithoutAddedAccessoriesInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutAddedAccessoriesInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutAddedAccessoriesInputSchema), z.lazy(() => UserUncheckedCreateWithoutAddedAccessoriesInputSchema) ]),
});

export default UserCreateOrConnectWithoutAddedAccessoriesInputSchema;
