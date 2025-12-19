import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserProfileWhereInputSchema } from './UserProfileWhereInputSchema';

export const UserProfileNullableRelationFilterSchema: z.ZodType<Prisma.UserProfileNullableRelationFilter> = z.strictObject({
  is: z.lazy(() => UserProfileWhereInputSchema).optional().nullable(),
  isNot: z.lazy(() => UserProfileWhereInputSchema).optional().nullable(),
});

export default UserProfileNullableRelationFilterSchema;
