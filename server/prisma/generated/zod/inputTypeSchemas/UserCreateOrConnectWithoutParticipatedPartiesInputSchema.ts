import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserCreateWithoutParticipatedPartiesInputSchema } from './UserCreateWithoutParticipatedPartiesInputSchema';
import { UserUncheckedCreateWithoutParticipatedPartiesInputSchema } from './UserUncheckedCreateWithoutParticipatedPartiesInputSchema';

export const UserCreateOrConnectWithoutParticipatedPartiesInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutParticipatedPartiesInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutParticipatedPartiesInputSchema), z.lazy(() => UserUncheckedCreateWithoutParticipatedPartiesInputSchema) ]),
});

export default UserCreateOrConnectWithoutParticipatedPartiesInputSchema;
