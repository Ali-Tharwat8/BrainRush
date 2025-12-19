import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserUpdateWithoutReportsReceivedInputSchema } from './UserUpdateWithoutReportsReceivedInputSchema';
import { UserUncheckedUpdateWithoutReportsReceivedInputSchema } from './UserUncheckedUpdateWithoutReportsReceivedInputSchema';
import { UserCreateWithoutReportsReceivedInputSchema } from './UserCreateWithoutReportsReceivedInputSchema';
import { UserUncheckedCreateWithoutReportsReceivedInputSchema } from './UserUncheckedCreateWithoutReportsReceivedInputSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';

export const UserUpsertWithoutReportsReceivedInputSchema: z.ZodType<Prisma.UserUpsertWithoutReportsReceivedInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutReportsReceivedInputSchema), z.lazy(() => UserUncheckedUpdateWithoutReportsReceivedInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutReportsReceivedInputSchema), z.lazy(() => UserUncheckedCreateWithoutReportsReceivedInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export default UserUpsertWithoutReportsReceivedInputSchema;
