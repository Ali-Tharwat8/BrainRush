import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutEquippedAccessoryInputSchema } from './UserCreateWithoutEquippedAccessoryInputSchema';
import { UserUncheckedCreateWithoutEquippedAccessoryInputSchema } from './UserUncheckedCreateWithoutEquippedAccessoryInputSchema';
import { UserCreateOrConnectWithoutEquippedAccessoryInputSchema } from './UserCreateOrConnectWithoutEquippedAccessoryInputSchema';
import { UserUpsertWithWhereUniqueWithoutEquippedAccessoryInputSchema } from './UserUpsertWithWhereUniqueWithoutEquippedAccessoryInputSchema';
import { UserCreateManyEquippedAccessoryInputEnvelopeSchema } from './UserCreateManyEquippedAccessoryInputEnvelopeSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateWithWhereUniqueWithoutEquippedAccessoryInputSchema } from './UserUpdateWithWhereUniqueWithoutEquippedAccessoryInputSchema';
import { UserUpdateManyWithWhereWithoutEquippedAccessoryInputSchema } from './UserUpdateManyWithWhereWithoutEquippedAccessoryInputSchema';
import { UserScalarWhereInputSchema } from './UserScalarWhereInputSchema';

export const UserUncheckedUpdateManyWithoutEquippedAccessoryNestedInputSchema: z.ZodType<Prisma.UserUncheckedUpdateManyWithoutEquippedAccessoryNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutEquippedAccessoryInputSchema), z.lazy(() => UserCreateWithoutEquippedAccessoryInputSchema).array(), z.lazy(() => UserUncheckedCreateWithoutEquippedAccessoryInputSchema), z.lazy(() => UserUncheckedCreateWithoutEquippedAccessoryInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => UserCreateOrConnectWithoutEquippedAccessoryInputSchema), z.lazy(() => UserCreateOrConnectWithoutEquippedAccessoryInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => UserUpsertWithWhereUniqueWithoutEquippedAccessoryInputSchema), z.lazy(() => UserUpsertWithWhereUniqueWithoutEquippedAccessoryInputSchema).array() ]).optional(),
  createMany: z.lazy(() => UserCreateManyEquippedAccessoryInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => UserWhereUniqueInputSchema), z.lazy(() => UserWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => UserUpdateWithWhereUniqueWithoutEquippedAccessoryInputSchema), z.lazy(() => UserUpdateWithWhereUniqueWithoutEquippedAccessoryInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => UserUpdateManyWithWhereWithoutEquippedAccessoryInputSchema), z.lazy(() => UserUpdateManyWithWhereWithoutEquippedAccessoryInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => UserScalarWhereInputSchema), z.lazy(() => UserScalarWhereInputSchema).array() ]).optional(),
});

export default UserUncheckedUpdateManyWithoutEquippedAccessoryNestedInputSchema;
