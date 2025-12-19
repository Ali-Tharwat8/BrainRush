import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserCreateWithoutAddedPacksInputSchema } from './UserCreateWithoutAddedPacksInputSchema';
import { UserUncheckedCreateWithoutAddedPacksInputSchema } from './UserUncheckedCreateWithoutAddedPacksInputSchema';

export const UserCreateOrConnectWithoutAddedPacksInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutAddedPacksInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutAddedPacksInputSchema), z.lazy(() => UserUncheckedCreateWithoutAddedPacksInputSchema) ]),
});

export default UserCreateOrConnectWithoutAddedPacksInputSchema;
