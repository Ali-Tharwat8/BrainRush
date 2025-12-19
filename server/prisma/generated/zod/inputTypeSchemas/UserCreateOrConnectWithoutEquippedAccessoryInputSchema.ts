import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserCreateWithoutEquippedAccessoryInputSchema } from './UserCreateWithoutEquippedAccessoryInputSchema';
import { UserUncheckedCreateWithoutEquippedAccessoryInputSchema } from './UserUncheckedCreateWithoutEquippedAccessoryInputSchema';

export const UserCreateOrConnectWithoutEquippedAccessoryInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutEquippedAccessoryInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutEquippedAccessoryInputSchema), z.lazy(() => UserUncheckedCreateWithoutEquippedAccessoryInputSchema) ]),
});

export default UserCreateOrConnectWithoutEquippedAccessoryInputSchema;
