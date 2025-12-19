import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestWhereInputSchema } from './RequestWhereInputSchema';
import { EnumRequestStatusFilterSchema } from './EnumRequestStatusFilterSchema';
import { RequestStatusSchema } from './RequestStatusSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { StringFilterSchema } from './StringFilterSchema';
import { QuizPackRelationFilterSchema } from './QuizPackRelationFilterSchema';
import { QuizPackWhereInputSchema } from './QuizPackWhereInputSchema';
import { UserRelationFilterSchema } from './UserRelationFilterSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { NotificationListRelationFilterSchema } from './NotificationListRelationFilterSchema';

export const RequestWhereUniqueInputSchema: z.ZodType<Prisma.RequestWhereUniqueInput> = z.union([
  z.object({
    id: z.string(),
    quizPackId: z.string(),
  }),
  z.object({
    id: z.string(),
  }),
  z.object({
    quizPackId: z.string(),
  }),
])
.and(z.strictObject({
  id: z.string().optional(),
  quizPackId: z.string().optional(),
  AND: z.union([ z.lazy(() => RequestWhereInputSchema), z.lazy(() => RequestWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => RequestWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => RequestWhereInputSchema), z.lazy(() => RequestWhereInputSchema).array() ]).optional(),
  status: z.union([ z.lazy(() => EnumRequestStatusFilterSchema), z.lazy(() => RequestStatusSchema) ]).optional(),
  creationDate: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  senderId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  quizPack: z.union([ z.lazy(() => QuizPackRelationFilterSchema), z.lazy(() => QuizPackWhereInputSchema) ]).optional(),
  sender: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
  notifications: z.lazy(() => NotificationListRelationFilterSchema).optional(),
}));

export default RequestWhereUniqueInputSchema;
