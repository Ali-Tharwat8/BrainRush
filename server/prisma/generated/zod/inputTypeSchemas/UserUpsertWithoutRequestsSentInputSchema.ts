import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserUpdateWithoutRequestsSentInputSchema } from './UserUpdateWithoutRequestsSentInputSchema';
import { UserUncheckedUpdateWithoutRequestsSentInputSchema } from './UserUncheckedUpdateWithoutRequestsSentInputSchema';
import { UserCreateWithoutRequestsSentInputSchema } from './UserCreateWithoutRequestsSentInputSchema';
import { UserUncheckedCreateWithoutRequestsSentInputSchema } from './UserUncheckedCreateWithoutRequestsSentInputSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';

export const UserUpsertWithoutRequestsSentInputSchema: z.ZodType<Prisma.UserUpsertWithoutRequestsSentInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutRequestsSentInputSchema), z.lazy(() => UserUncheckedUpdateWithoutRequestsSentInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutRequestsSentInputSchema), z.lazy(() => UserUncheckedCreateWithoutRequestsSentInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export default UserUpsertWithoutRequestsSentInputSchema;
