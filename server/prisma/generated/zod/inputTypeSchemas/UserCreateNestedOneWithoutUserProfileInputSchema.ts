import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutUserProfileInputSchema } from './UserCreateWithoutUserProfileInputSchema';
import { UserUncheckedCreateWithoutUserProfileInputSchema } from './UserUncheckedCreateWithoutUserProfileInputSchema';
import { UserCreateOrConnectWithoutUserProfileInputSchema } from './UserCreateOrConnectWithoutUserProfileInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';

export const UserCreateNestedOneWithoutUserProfileInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutUserProfileInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutUserProfileInputSchema), z.lazy(() => UserUncheckedCreateWithoutUserProfileInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutUserProfileInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export default UserCreateNestedOneWithoutUserProfileInputSchema;
