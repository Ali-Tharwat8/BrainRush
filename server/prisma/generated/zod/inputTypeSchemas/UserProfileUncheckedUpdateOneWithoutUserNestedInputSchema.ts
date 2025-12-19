import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserProfileCreateWithoutUserInputSchema } from './UserProfileCreateWithoutUserInputSchema';
import { UserProfileUncheckedCreateWithoutUserInputSchema } from './UserProfileUncheckedCreateWithoutUserInputSchema';
import { UserProfileCreateOrConnectWithoutUserInputSchema } from './UserProfileCreateOrConnectWithoutUserInputSchema';
import { UserProfileUpsertWithoutUserInputSchema } from './UserProfileUpsertWithoutUserInputSchema';
import { UserProfileWhereInputSchema } from './UserProfileWhereInputSchema';
import { UserProfileWhereUniqueInputSchema } from './UserProfileWhereUniqueInputSchema';
import { UserProfileUpdateToOneWithWhereWithoutUserInputSchema } from './UserProfileUpdateToOneWithWhereWithoutUserInputSchema';
import { UserProfileUpdateWithoutUserInputSchema } from './UserProfileUpdateWithoutUserInputSchema';
import { UserProfileUncheckedUpdateWithoutUserInputSchema } from './UserProfileUncheckedUpdateWithoutUserInputSchema';

export const UserProfileUncheckedUpdateOneWithoutUserNestedInputSchema: z.ZodType<Prisma.UserProfileUncheckedUpdateOneWithoutUserNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserProfileCreateWithoutUserInputSchema), z.lazy(() => UserProfileUncheckedCreateWithoutUserInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserProfileCreateOrConnectWithoutUserInputSchema).optional(),
  upsert: z.lazy(() => UserProfileUpsertWithoutUserInputSchema).optional(),
  disconnect: z.union([ z.boolean(),z.lazy(() => UserProfileWhereInputSchema) ]).optional(),
  delete: z.union([ z.boolean(),z.lazy(() => UserProfileWhereInputSchema) ]).optional(),
  connect: z.lazy(() => UserProfileWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserProfileUpdateToOneWithWhereWithoutUserInputSchema), z.lazy(() => UserProfileUpdateWithoutUserInputSchema), z.lazy(() => UserProfileUncheckedUpdateWithoutUserInputSchema) ]).optional(),
});

export default UserProfileUncheckedUpdateOneWithoutUserNestedInputSchema;
