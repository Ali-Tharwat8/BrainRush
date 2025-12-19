import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserUpdateWithoutAddedWordsInputSchema } from './UserUpdateWithoutAddedWordsInputSchema';
import { UserUncheckedUpdateWithoutAddedWordsInputSchema } from './UserUncheckedUpdateWithoutAddedWordsInputSchema';
import { UserCreateWithoutAddedWordsInputSchema } from './UserCreateWithoutAddedWordsInputSchema';
import { UserUncheckedCreateWithoutAddedWordsInputSchema } from './UserUncheckedCreateWithoutAddedWordsInputSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';

export const UserUpsertWithoutAddedWordsInputSchema: z.ZodType<Prisma.UserUpsertWithoutAddedWordsInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutAddedWordsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutAddedWordsInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutAddedWordsInputSchema), z.lazy(() => UserUncheckedCreateWithoutAddedWordsInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export default UserUpsertWithoutAddedWordsInputSchema;
