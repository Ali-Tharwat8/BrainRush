import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserUpdateWithoutMessagesReceivedInputSchema } from './UserUpdateWithoutMessagesReceivedInputSchema';
import { UserUncheckedUpdateWithoutMessagesReceivedInputSchema } from './UserUncheckedUpdateWithoutMessagesReceivedInputSchema';
import { UserCreateWithoutMessagesReceivedInputSchema } from './UserCreateWithoutMessagesReceivedInputSchema';
import { UserUncheckedCreateWithoutMessagesReceivedInputSchema } from './UserUncheckedCreateWithoutMessagesReceivedInputSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';

export const UserUpsertWithoutMessagesReceivedInputSchema: z.ZodType<Prisma.UserUpsertWithoutMessagesReceivedInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutMessagesReceivedInputSchema), z.lazy(() => UserUncheckedUpdateWithoutMessagesReceivedInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutMessagesReceivedInputSchema), z.lazy(() => UserUncheckedCreateWithoutMessagesReceivedInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export default UserUpsertWithoutMessagesReceivedInputSchema;
