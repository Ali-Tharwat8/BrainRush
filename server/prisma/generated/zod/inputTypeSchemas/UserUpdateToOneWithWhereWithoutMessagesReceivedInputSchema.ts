import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserUpdateWithoutMessagesReceivedInputSchema } from './UserUpdateWithoutMessagesReceivedInputSchema';
import { UserUncheckedUpdateWithoutMessagesReceivedInputSchema } from './UserUncheckedUpdateWithoutMessagesReceivedInputSchema';

export const UserUpdateToOneWithWhereWithoutMessagesReceivedInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutMessagesReceivedInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutMessagesReceivedInputSchema), z.lazy(() => UserUncheckedUpdateWithoutMessagesReceivedInputSchema) ]),
});

export default UserUpdateToOneWithWhereWithoutMessagesReceivedInputSchema;
