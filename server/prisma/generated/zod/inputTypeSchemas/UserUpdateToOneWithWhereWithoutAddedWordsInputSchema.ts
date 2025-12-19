import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserUpdateWithoutAddedWordsInputSchema } from './UserUpdateWithoutAddedWordsInputSchema';
import { UserUncheckedUpdateWithoutAddedWordsInputSchema } from './UserUncheckedUpdateWithoutAddedWordsInputSchema';

export const UserUpdateToOneWithWhereWithoutAddedWordsInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutAddedWordsInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutAddedWordsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutAddedWordsInputSchema) ]),
});

export default UserUpdateToOneWithWhereWithoutAddedWordsInputSchema;
