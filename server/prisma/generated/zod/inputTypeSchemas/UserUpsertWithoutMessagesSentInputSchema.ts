import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserUpdateWithoutMessagesSentInputSchema } from './UserUpdateWithoutMessagesSentInputSchema';
import { UserUncheckedUpdateWithoutMessagesSentInputSchema } from './UserUncheckedUpdateWithoutMessagesSentInputSchema';
import { UserCreateWithoutMessagesSentInputSchema } from './UserCreateWithoutMessagesSentInputSchema';
import { UserUncheckedCreateWithoutMessagesSentInputSchema } from './UserUncheckedCreateWithoutMessagesSentInputSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';

export const UserUpsertWithoutMessagesSentInputSchema: z.ZodType<Prisma.UserUpsertWithoutMessagesSentInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutMessagesSentInputSchema), z.lazy(() => UserUncheckedUpdateWithoutMessagesSentInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutMessagesSentInputSchema), z.lazy(() => UserUncheckedCreateWithoutMessagesSentInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export default UserUpsertWithoutMessagesSentInputSchema;
