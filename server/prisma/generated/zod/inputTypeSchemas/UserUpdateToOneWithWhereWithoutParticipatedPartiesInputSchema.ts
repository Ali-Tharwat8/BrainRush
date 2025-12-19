import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserUpdateWithoutParticipatedPartiesInputSchema } from './UserUpdateWithoutParticipatedPartiesInputSchema';
import { UserUncheckedUpdateWithoutParticipatedPartiesInputSchema } from './UserUncheckedUpdateWithoutParticipatedPartiesInputSchema';

export const UserUpdateToOneWithWhereWithoutParticipatedPartiesInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutParticipatedPartiesInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutParticipatedPartiesInputSchema), z.lazy(() => UserUncheckedUpdateWithoutParticipatedPartiesInputSchema) ]),
});

export default UserUpdateToOneWithWhereWithoutParticipatedPartiesInputSchema;
