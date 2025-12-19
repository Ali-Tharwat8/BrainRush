import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserProfileUpdateWithoutUserInputSchema } from './UserProfileUpdateWithoutUserInputSchema';
import { UserProfileUncheckedUpdateWithoutUserInputSchema } from './UserProfileUncheckedUpdateWithoutUserInputSchema';
import { UserProfileCreateWithoutUserInputSchema } from './UserProfileCreateWithoutUserInputSchema';
import { UserProfileUncheckedCreateWithoutUserInputSchema } from './UserProfileUncheckedCreateWithoutUserInputSchema';
import { UserProfileWhereInputSchema } from './UserProfileWhereInputSchema';

export const UserProfileUpsertWithoutUserInputSchema: z.ZodType<Prisma.UserProfileUpsertWithoutUserInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserProfileUpdateWithoutUserInputSchema), z.lazy(() => UserProfileUncheckedUpdateWithoutUserInputSchema) ]),
  create: z.union([ z.lazy(() => UserProfileCreateWithoutUserInputSchema), z.lazy(() => UserProfileUncheckedCreateWithoutUserInputSchema) ]),
  where: z.lazy(() => UserProfileWhereInputSchema).optional(),
});

export default UserProfileUpsertWithoutUserInputSchema;
