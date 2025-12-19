import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFilterSchema } from './StringFilterSchema';
import { EnumRequestStatusFilterSchema } from './EnumRequestStatusFilterSchema';
import { RequestStatusSchema } from './RequestStatusSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { QuizPackRelationFilterSchema } from './QuizPackRelationFilterSchema';
import { QuizPackWhereInputSchema } from './QuizPackWhereInputSchema';
import { UserRelationFilterSchema } from './UserRelationFilterSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { NotificationListRelationFilterSchema } from './NotificationListRelationFilterSchema';

export const RequestWhereInputSchema: z.ZodType<Prisma.RequestWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => RequestWhereInputSchema), z.lazy(() => RequestWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => RequestWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => RequestWhereInputSchema), z.lazy(() => RequestWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  status: z.union([ z.lazy(() => EnumRequestStatusFilterSchema), z.lazy(() => RequestStatusSchema) ]).optional(),
  creationDate: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  quizPackId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  senderId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  quizPack: z.union([ z.lazy(() => QuizPackRelationFilterSchema), z.lazy(() => QuizPackWhereInputSchema) ]).optional(),
  sender: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
  notifications: z.lazy(() => NotificationListRelationFilterSchema).optional(),
});

export default RequestWhereInputSchema;
