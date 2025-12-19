import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFilterSchema } from './StringFilterSchema';
import { IntFilterSchema } from './IntFilterSchema';
import { StringNullableFilterSchema } from './StringNullableFilterSchema';
import { EnumUserProfileStatusFilterSchema } from './EnumUserProfileStatusFilterSchema';
import { UserProfileStatusSchema } from './UserProfileStatusSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { UserRelationFilterSchema } from './UserRelationFilterSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';

export const UserProfileWhereInputSchema: z.ZodType<Prisma.UserProfileWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => UserProfileWhereInputSchema), z.lazy(() => UserProfileWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => UserProfileWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => UserProfileWhereInputSchema), z.lazy(() => UserProfileWhereInputSchema).array() ]).optional(),
  userId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  hungScore: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  questionScore: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  displayName: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  avatarUrl: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  bio: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  status: z.union([ z.lazy(() => EnumUserProfileStatusFilterSchema), z.lazy(() => UserProfileStatusSchema) ]).optional(),
  lastSeenAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  coins: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  user: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
});

export default UserProfileWhereInputSchema;
