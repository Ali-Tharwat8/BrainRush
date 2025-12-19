import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserCreateWithoutMessagesReceivedInputSchema } from './UserCreateWithoutMessagesReceivedInputSchema';
import { UserUncheckedCreateWithoutMessagesReceivedInputSchema } from './UserUncheckedCreateWithoutMessagesReceivedInputSchema';

export const UserCreateOrConnectWithoutMessagesReceivedInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutMessagesReceivedInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutMessagesReceivedInputSchema), z.lazy(() => UserUncheckedCreateWithoutMessagesReceivedInputSchema) ]),
});

export default UserCreateOrConnectWithoutMessagesReceivedInputSchema;
