import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFilterSchema } from './StringFilterSchema';
import { EnumNotificationTypeFilterSchema } from './EnumNotificationTypeFilterSchema';
import { NotificationTypeSchema } from './NotificationTypeSchema';
import { EnumNotificationStatusFilterSchema } from './EnumNotificationStatusFilterSchema';
import { NotificationStatusSchema } from './NotificationStatusSchema';
import { StringNullableFilterSchema } from './StringNullableFilterSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { UserRelationFilterSchema } from './UserRelationFilterSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { PartyNullableRelationFilterSchema } from './PartyNullableRelationFilterSchema';
import { PartyWhereInputSchema } from './PartyWhereInputSchema';
import { ReportNullableRelationFilterSchema } from './ReportNullableRelationFilterSchema';
import { ReportWhereInputSchema } from './ReportWhereInputSchema';
import { RequestNullableRelationFilterSchema } from './RequestNullableRelationFilterSchema';
import { RequestWhereInputSchema } from './RequestWhereInputSchema';

export const NotificationWhereInputSchema: z.ZodType<Prisma.NotificationWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => NotificationWhereInputSchema), z.lazy(() => NotificationWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => NotificationWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => NotificationWhereInputSchema), z.lazy(() => NotificationWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  type: z.union([ z.lazy(() => EnumNotificationTypeFilterSchema), z.lazy(() => NotificationTypeSchema) ]).optional(),
  status: z.union([ z.lazy(() => EnumNotificationStatusFilterSchema), z.lazy(() => NotificationStatusSchema) ]).optional(),
  content: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  targetId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  causerId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  partyRoomCode: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  reportId: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  requestId: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  targetUser: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
  causerUser: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
  relatedParty: z.union([ z.lazy(() => PartyNullableRelationFilterSchema), z.lazy(() => PartyWhereInputSchema) ]).optional().nullable(),
  relatedReport: z.union([ z.lazy(() => ReportNullableRelationFilterSchema), z.lazy(() => ReportWhereInputSchema) ]).optional().nullable(),
  relatedRequest: z.union([ z.lazy(() => RequestNullableRelationFilterSchema), z.lazy(() => RequestWhereInputSchema) ]).optional().nullable(),
});

export default NotificationWhereInputSchema;
