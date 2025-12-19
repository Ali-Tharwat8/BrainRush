import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutAddedWordsInputSchema } from './UserCreateWithoutAddedWordsInputSchema';
import { UserUncheckedCreateWithoutAddedWordsInputSchema } from './UserUncheckedCreateWithoutAddedWordsInputSchema';
import { UserCreateOrConnectWithoutAddedWordsInputSchema } from './UserCreateOrConnectWithoutAddedWordsInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';

export const UserCreateNestedOneWithoutAddedWordsInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutAddedWordsInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutAddedWordsInputSchema), z.lazy(() => UserUncheckedCreateWithoutAddedWordsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutAddedWordsInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export default UserCreateNestedOneWithoutAddedWordsInputSchema;
