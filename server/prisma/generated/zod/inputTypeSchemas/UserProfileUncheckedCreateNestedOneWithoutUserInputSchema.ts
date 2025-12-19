import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserProfileCreateWithoutUserInputSchema } from './UserProfileCreateWithoutUserInputSchema';
import { UserProfileUncheckedCreateWithoutUserInputSchema } from './UserProfileUncheckedCreateWithoutUserInputSchema';
import { UserProfileCreateOrConnectWithoutUserInputSchema } from './UserProfileCreateOrConnectWithoutUserInputSchema';
import { UserProfileWhereUniqueInputSchema } from './UserProfileWhereUniqueInputSchema';

export const UserProfileUncheckedCreateNestedOneWithoutUserInputSchema: z.ZodType<Prisma.UserProfileUncheckedCreateNestedOneWithoutUserInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserProfileCreateWithoutUserInputSchema), z.lazy(() => UserProfileUncheckedCreateWithoutUserInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserProfileCreateOrConnectWithoutUserInputSchema).optional(),
  connect: z.lazy(() => UserProfileWhereUniqueInputSchema).optional(),
});

export default UserProfileUncheckedCreateNestedOneWithoutUserInputSchema;
