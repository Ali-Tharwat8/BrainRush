import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserUpdateWithoutMessagesSentInputSchema } from './UserUpdateWithoutMessagesSentInputSchema';
import { UserUncheckedUpdateWithoutMessagesSentInputSchema } from './UserUncheckedUpdateWithoutMessagesSentInputSchema';

export const UserUpdateToOneWithWhereWithoutMessagesSentInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutMessagesSentInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutMessagesSentInputSchema), z.lazy(() => UserUncheckedUpdateWithoutMessagesSentInputSchema) ]),
});

export default UserUpdateToOneWithWhereWithoutMessagesSentInputSchema;
