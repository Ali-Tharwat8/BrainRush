import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutReportsReceivedInputSchema } from './UserCreateWithoutReportsReceivedInputSchema';
import { UserUncheckedCreateWithoutReportsReceivedInputSchema } from './UserUncheckedCreateWithoutReportsReceivedInputSchema';
import { UserCreateOrConnectWithoutReportsReceivedInputSchema } from './UserCreateOrConnectWithoutReportsReceivedInputSchema';
import { UserUpsertWithoutReportsReceivedInputSchema } from './UserUpsertWithoutReportsReceivedInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateToOneWithWhereWithoutReportsReceivedInputSchema } from './UserUpdateToOneWithWhereWithoutReportsReceivedInputSchema';
import { UserUpdateWithoutReportsReceivedInputSchema } from './UserUpdateWithoutReportsReceivedInputSchema';
import { UserUncheckedUpdateWithoutReportsReceivedInputSchema } from './UserUncheckedUpdateWithoutReportsReceivedInputSchema';

export const UserUpdateOneRequiredWithoutReportsReceivedNestedInputSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutReportsReceivedNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutReportsReceivedInputSchema), z.lazy(() => UserUncheckedCreateWithoutReportsReceivedInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutReportsReceivedInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutReportsReceivedInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutReportsReceivedInputSchema), z.lazy(() => UserUpdateWithoutReportsReceivedInputSchema), z.lazy(() => UserUncheckedUpdateWithoutReportsReceivedInputSchema) ]).optional(),
});

export default UserUpdateOneRequiredWithoutReportsReceivedNestedInputSchema;
