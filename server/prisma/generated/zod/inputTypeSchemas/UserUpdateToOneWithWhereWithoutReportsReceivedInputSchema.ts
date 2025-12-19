import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserUpdateWithoutReportsReceivedInputSchema } from './UserUpdateWithoutReportsReceivedInputSchema';
import { UserUncheckedUpdateWithoutReportsReceivedInputSchema } from './UserUncheckedUpdateWithoutReportsReceivedInputSchema';

export const UserUpdateToOneWithWhereWithoutReportsReceivedInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutReportsReceivedInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutReportsReceivedInputSchema), z.lazy(() => UserUncheckedUpdateWithoutReportsReceivedInputSchema) ]),
});

export default UserUpdateToOneWithWhereWithoutReportsReceivedInputSchema;
