import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserUpdateWithoutRequestsSentInputSchema } from './UserUpdateWithoutRequestsSentInputSchema';
import { UserUncheckedUpdateWithoutRequestsSentInputSchema } from './UserUncheckedUpdateWithoutRequestsSentInputSchema';

export const UserUpdateToOneWithWhereWithoutRequestsSentInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutRequestsSentInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutRequestsSentInputSchema), z.lazy(() => UserUncheckedUpdateWithoutRequestsSentInputSchema) ]),
});

export default UserUpdateToOneWithWhereWithoutRequestsSentInputSchema;
