import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserProfileWhereInputSchema } from './UserProfileWhereInputSchema';
import { UserProfileUpdateWithoutUserInputSchema } from './UserProfileUpdateWithoutUserInputSchema';
import { UserProfileUncheckedUpdateWithoutUserInputSchema } from './UserProfileUncheckedUpdateWithoutUserInputSchema';

export const UserProfileUpdateToOneWithWhereWithoutUserInputSchema: z.ZodType<Prisma.UserProfileUpdateToOneWithWhereWithoutUserInput> = z.strictObject({
  where: z.lazy(() => UserProfileWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserProfileUpdateWithoutUserInputSchema), z.lazy(() => UserProfileUncheckedUpdateWithoutUserInputSchema) ]),
});

export default UserProfileUpdateToOneWithWhereWithoutUserInputSchema;
