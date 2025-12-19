import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateWithoutAddedWordsInputSchema } from './UserCreateWithoutAddedWordsInputSchema';
import { UserUncheckedCreateWithoutAddedWordsInputSchema } from './UserUncheckedCreateWithoutAddedWordsInputSchema';
import { UserCreateOrConnectWithoutAddedWordsInputSchema } from './UserCreateOrConnectWithoutAddedWordsInputSchema';
import { UserUpsertWithoutAddedWordsInputSchema } from './UserUpsertWithoutAddedWordsInputSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserUpdateToOneWithWhereWithoutAddedWordsInputSchema } from './UserUpdateToOneWithWhereWithoutAddedWordsInputSchema';
import { UserUpdateWithoutAddedWordsInputSchema } from './UserUpdateWithoutAddedWordsInputSchema';
import { UserUncheckedUpdateWithoutAddedWordsInputSchema } from './UserUncheckedUpdateWithoutAddedWordsInputSchema';

export const UserUpdateOneWithoutAddedWordsNestedInputSchema: z.ZodType<Prisma.UserUpdateOneWithoutAddedWordsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutAddedWordsInputSchema), z.lazy(() => UserUncheckedCreateWithoutAddedWordsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutAddedWordsInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutAddedWordsInputSchema).optional(),
  disconnect: z.union([ z.boolean(),z.lazy(() => UserWhereInputSchema) ]).optional(),
  delete: z.union([ z.boolean(),z.lazy(() => UserWhereInputSchema) ]).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutAddedWordsInputSchema), z.lazy(() => UserUpdateWithoutAddedWordsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutAddedWordsInputSchema) ]).optional(),
});

export default UserUpdateOneWithoutAddedWordsNestedInputSchema;
