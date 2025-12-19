import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutEquippedAccessoryInputSchema } from './UserCreateWithoutEquippedAccessoryInputSchema';
import { UserUncheckedCreateWithoutEquippedAccessoryInputSchema } from './UserUncheckedCreateWithoutEquippedAccessoryInputSchema';
import { UserCreateOrConnectWithoutEquippedAccessoryInputSchema } from './UserCreateOrConnectWithoutEquippedAccessoryInputSchema';
import { UserCreateManyEquippedAccessoryInputEnvelopeSchema } from './UserCreateManyEquippedAccessoryInputEnvelopeSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';

export const UserUncheckedCreateNestedManyWithoutEquippedAccessoryInputSchema: z.ZodType<Prisma.UserUncheckedCreateNestedManyWithoutEquippedAccessoryInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutEquippedAccessoryInputSchema), z.lazy(() => UserCreateWithoutEquippedAccessoryInputSchema).array(), z.lazy(() => UserUncheckedCreateWithoutEquippedAccessoryInputSchema), z.lazy(() => UserUncheckedCreateWithoutEquippedAccessoryInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => UserCreateOrConnectWithoutEquippedAccessoryInputSchema), z.lazy(() => UserCreateOrConnectWithoutEquippedAccessoryInputSchema).array() ]).optional(),
  createMany: z.lazy(() => UserCreateManyEquippedAccessoryInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
});

export default UserUncheckedCreateNestedManyWithoutEquippedAccessoryInputSchema;
