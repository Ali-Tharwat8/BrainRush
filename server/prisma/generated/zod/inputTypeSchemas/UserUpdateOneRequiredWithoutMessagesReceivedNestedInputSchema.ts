import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutMessagesReceivedInputSchema } from './UserCreateWithoutMessagesReceivedInputSchema';
import { UserUncheckedCreateWithoutMessagesReceivedInputSchema } from './UserUncheckedCreateWithoutMessagesReceivedInputSchema';
import { UserCreateOrConnectWithoutMessagesReceivedInputSchema } from './UserCreateOrConnectWithoutMessagesReceivedInputSchema';
import { UserUpsertWithoutMessagesReceivedInputSchema } from './UserUpsertWithoutMessagesReceivedInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateToOneWithWhereWithoutMessagesReceivedInputSchema } from './UserUpdateToOneWithWhereWithoutMessagesReceivedInputSchema';
import { UserUpdateWithoutMessagesReceivedInputSchema } from './UserUpdateWithoutMessagesReceivedInputSchema';
import { UserUncheckedUpdateWithoutMessagesReceivedInputSchema } from './UserUncheckedUpdateWithoutMessagesReceivedInputSchema';

export const UserUpdateOneRequiredWithoutMessagesReceivedNestedInputSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutMessagesReceivedNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutMessagesReceivedInputSchema), z.lazy(() => UserUncheckedCreateWithoutMessagesReceivedInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutMessagesReceivedInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutMessagesReceivedInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutMessagesReceivedInputSchema), z.lazy(() => UserUpdateWithoutMessagesReceivedInputSchema), z.lazy(() => UserUncheckedUpdateWithoutMessagesReceivedInputSchema) ]).optional(),
});

export default UserUpdateOneRequiredWithoutMessagesReceivedNestedInputSchema;
