import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserCreateWithoutAddedWordsInputSchema } from './UserCreateWithoutAddedWordsInputSchema';
import { UserUncheckedCreateWithoutAddedWordsInputSchema } from './UserUncheckedCreateWithoutAddedWordsInputSchema';

export const UserCreateOrConnectWithoutAddedWordsInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutAddedWordsInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutAddedWordsInputSchema), z.lazy(() => UserUncheckedCreateWithoutAddedWordsInputSchema) ]),
});

export default UserCreateOrConnectWithoutAddedWordsInputSchema;
