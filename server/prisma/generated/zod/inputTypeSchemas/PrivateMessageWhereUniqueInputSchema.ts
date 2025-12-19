import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PrivateMessageWhereInputSchema } from './PrivateMessageWhereInputSchema';
import { StringFilterSchema } from './StringFilterSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { UserRelationFilterSchema } from './UserRelationFilterSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';

export const PrivateMessageWhereUniqueInputSchema: z.ZodType<Prisma.PrivateMessageWhereUniqueInput> = z.object({
  id: z.string(),
})
.and(z.strictObject({
  id: z.string().optional(),
  AND: z.union([ z.lazy(() => PrivateMessageWhereInputSchema), z.lazy(() => PrivateMessageWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => PrivateMessageWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => PrivateMessageWhereInputSchema), z.lazy(() => PrivateMessageWhereInputSchema).array() ]).optional(),
  content: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  creationDate: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  senderId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  receiverId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  sender: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
  receiver: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
}));

export default PrivateMessageWhereUniqueInputSchema;
