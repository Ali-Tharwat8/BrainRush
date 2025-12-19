import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutMessagesReceivedInputSchema } from './UserCreateWithoutMessagesReceivedInputSchema';
import { UserUncheckedCreateWithoutMessagesReceivedInputSchema } from './UserUncheckedCreateWithoutMessagesReceivedInputSchema';
import { UserCreateOrConnectWithoutMessagesReceivedInputSchema } from './UserCreateOrConnectWithoutMessagesReceivedInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';

export const UserCreateNestedOneWithoutMessagesReceivedInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutMessagesReceivedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutMessagesReceivedInputSchema), z.lazy(() => UserUncheckedCreateWithoutMessagesReceivedInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutMessagesReceivedInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export default UserCreateNestedOneWithoutMessagesReceivedInputSchema;
