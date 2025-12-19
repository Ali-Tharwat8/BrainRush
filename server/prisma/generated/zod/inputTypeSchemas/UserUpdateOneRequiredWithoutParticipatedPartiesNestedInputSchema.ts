import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutParticipatedPartiesInputSchema } from './UserCreateWithoutParticipatedPartiesInputSchema';
import { UserUncheckedCreateWithoutParticipatedPartiesInputSchema } from './UserUncheckedCreateWithoutParticipatedPartiesInputSchema';
import { UserCreateOrConnectWithoutParticipatedPartiesInputSchema } from './UserCreateOrConnectWithoutParticipatedPartiesInputSchema';
import { UserUpsertWithoutParticipatedPartiesInputSchema } from './UserUpsertWithoutParticipatedPartiesInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateToOneWithWhereWithoutParticipatedPartiesInputSchema } from './UserUpdateToOneWithWhereWithoutParticipatedPartiesInputSchema';
import { UserUpdateWithoutParticipatedPartiesInputSchema } from './UserUpdateWithoutParticipatedPartiesInputSchema';
import { UserUncheckedUpdateWithoutParticipatedPartiesInputSchema } from './UserUncheckedUpdateWithoutParticipatedPartiesInputSchema';

export const UserUpdateOneRequiredWithoutParticipatedPartiesNestedInputSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutParticipatedPartiesNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutParticipatedPartiesInputSchema), z.lazy(() => UserUncheckedCreateWithoutParticipatedPartiesInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutParticipatedPartiesInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutParticipatedPartiesInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutParticipatedPartiesInputSchema), z.lazy(() => UserUpdateWithoutParticipatedPartiesInputSchema), z.lazy(() => UserUncheckedUpdateWithoutParticipatedPartiesInputSchema) ]).optional(),
});

export default UserUpdateOneRequiredWithoutParticipatedPartiesNestedInputSchema;
