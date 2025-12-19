import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserCreateWithoutCreatedPartiesInputSchema } from './UserCreateWithoutCreatedPartiesInputSchema';
import { UserUncheckedCreateWithoutCreatedPartiesInputSchema } from './UserUncheckedCreateWithoutCreatedPartiesInputSchema';

export const UserCreateOrConnectWithoutCreatedPartiesInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutCreatedPartiesInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutCreatedPartiesInputSchema), z.lazy(() => UserUncheckedCreateWithoutCreatedPartiesInputSchema) ]),
});

export default UserCreateOrConnectWithoutCreatedPartiesInputSchema;
