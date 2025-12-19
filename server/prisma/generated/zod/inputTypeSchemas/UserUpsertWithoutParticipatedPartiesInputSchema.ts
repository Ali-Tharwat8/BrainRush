import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserUpdateWithoutParticipatedPartiesInputSchema } from './UserUpdateWithoutParticipatedPartiesInputSchema';
import { UserUncheckedUpdateWithoutParticipatedPartiesInputSchema } from './UserUncheckedUpdateWithoutParticipatedPartiesInputSchema';
import { UserCreateWithoutParticipatedPartiesInputSchema } from './UserCreateWithoutParticipatedPartiesInputSchema';
import { UserUncheckedCreateWithoutParticipatedPartiesInputSchema } from './UserUncheckedCreateWithoutParticipatedPartiesInputSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';

export const UserUpsertWithoutParticipatedPartiesInputSchema: z.ZodType<Prisma.UserUpsertWithoutParticipatedPartiesInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutParticipatedPartiesInputSchema), z.lazy(() => UserUncheckedUpdateWithoutParticipatedPartiesInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutParticipatedPartiesInputSchema), z.lazy(() => UserUncheckedCreateWithoutParticipatedPartiesInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export default UserUpsertWithoutParticipatedPartiesInputSchema;
