import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserProfileWhereInputSchema } from './UserProfileWhereInputSchema';
import { IntFilterSchema } from './IntFilterSchema';
import { StringFilterSchema } from './StringFilterSchema';
import { StringNullableFilterSchema } from './StringNullableFilterSchema';
import { EnumUserProfileStatusFilterSchema } from './EnumUserProfileStatusFilterSchema';
import { UserProfileStatusSchema } from './UserProfileStatusSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { UserRelationFilterSchema } from './UserRelationFilterSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';

export const UserProfileWhereUniqueInputSchema: z.ZodType<Prisma.UserProfileWhereUniqueInput> = z.object({
  userId: z.string(),
})
.and(z.strictObject({
  userId: z.string().optional(),
  AND: z.union([ z.lazy(() => UserProfileWhereInputSchema), z.lazy(() => UserProfileWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => UserProfileWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => UserProfileWhereInputSchema), z.lazy(() => UserProfileWhereInputSchema).array() ]).optional(),
  hungScore: z.union([ z.lazy(() => IntFilterSchema), z.number().int() ]).optional(),
  questionScore: z.union([ z.lazy(() => IntFilterSchema), z.number().int() ]).optional(),
  displayName: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  avatarUrl: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  bio: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  status: z.union([ z.lazy(() => EnumUserProfileStatusFilterSchema), z.lazy(() => UserProfileStatusSchema) ]).optional(),
  lastSeenAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  coins: z.union([ z.lazy(() => IntFilterSchema), z.number().int() ]).optional(),
  user: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
}));

export default UserProfileWhereUniqueInputSchema;
