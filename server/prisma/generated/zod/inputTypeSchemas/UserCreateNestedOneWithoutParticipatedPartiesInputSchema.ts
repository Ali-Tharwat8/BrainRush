import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutParticipatedPartiesInputSchema } from './UserCreateWithoutParticipatedPartiesInputSchema';
import { UserUncheckedCreateWithoutParticipatedPartiesInputSchema } from './UserUncheckedCreateWithoutParticipatedPartiesInputSchema';
import { UserCreateOrConnectWithoutParticipatedPartiesInputSchema } from './UserCreateOrConnectWithoutParticipatedPartiesInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';

export const UserCreateNestedOneWithoutParticipatedPartiesInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutParticipatedPartiesInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutParticipatedPartiesInputSchema), z.lazy(() => UserUncheckedCreateWithoutParticipatedPartiesInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutParticipatedPartiesInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export default UserCreateNestedOneWithoutParticipatedPartiesInputSchema;
