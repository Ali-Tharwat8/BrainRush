import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserCreateWithoutUserProfileInputSchema } from './UserCreateWithoutUserProfileInputSchema';
import { UserUncheckedCreateWithoutUserProfileInputSchema } from './UserUncheckedCreateWithoutUserProfileInputSchema';

export const UserCreateOrConnectWithoutUserProfileInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutUserProfileInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutUserProfileInputSchema), z.lazy(() => UserUncheckedCreateWithoutUserProfileInputSchema) ]),
});

export default UserCreateOrConnectWithoutUserProfileInputSchema;
