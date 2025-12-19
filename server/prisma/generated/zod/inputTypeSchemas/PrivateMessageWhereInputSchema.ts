import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFilterSchema } from './StringFilterSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { UserRelationFilterSchema } from './UserRelationFilterSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';

export const PrivateMessageWhereInputSchema: z.ZodType<Prisma.PrivateMessageWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => PrivateMessageWhereInputSchema), z.lazy(() => PrivateMessageWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => PrivateMessageWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => PrivateMessageWhereInputSchema), z.lazy(() => PrivateMessageWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  content: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  creationDate: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  senderId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  receiverId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  sender: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
  receiver: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
});

export default PrivateMessageWhereInputSchema;
