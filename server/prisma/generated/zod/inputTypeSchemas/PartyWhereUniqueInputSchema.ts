import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyWhereInputSchema } from './PartyWhereInputSchema';
import { StringFilterSchema } from './StringFilterSchema';
import { EnumPartyTypeFilterSchema } from './EnumPartyTypeFilterSchema';
import { PartyTypeSchema } from './PartyTypeSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { EnumGameTypeFilterSchema } from './EnumGameTypeFilterSchema';
import { GameTypeSchema } from './GameTypeSchema';
import { EnumPartyStatusFilterSchema } from './EnumPartyStatusFilterSchema';
import { PartyStatusSchema } from './PartyStatusSchema';
import { StringNullableFilterSchema } from './StringNullableFilterSchema';
import { QuizPackNullableRelationFilterSchema } from './QuizPackNullableRelationFilterSchema';
import { QuizPackWhereInputSchema } from './QuizPackWhereInputSchema';
import { UserRelationFilterSchema } from './UserRelationFilterSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { PartyParticipantListRelationFilterSchema } from './PartyParticipantListRelationFilterSchema';
import { NotificationListRelationFilterSchema } from './NotificationListRelationFilterSchema';

export const PartyWhereUniqueInputSchema: z.ZodType<Prisma.PartyWhereUniqueInput> = z.object({
  roomCode: z.string(),
})
.and(z.strictObject({
  roomCode: z.string().optional(),
  AND: z.union([ z.lazy(() => PartyWhereInputSchema), z.lazy(() => PartyWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => PartyWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => PartyWhereInputSchema), z.lazy(() => PartyWhereInputSchema).array() ]).optional(),
  name: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  type: z.union([ z.lazy(() => EnumPartyTypeFilterSchema), z.lazy(() => PartyTypeSchema) ]).optional(),
  creationDate: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  gameType: z.union([ z.lazy(() => EnumGameTypeFilterSchema), z.lazy(() => GameTypeSchema) ]).optional(),
  status: z.union([ z.lazy(() => EnumPartyStatusFilterSchema), z.lazy(() => PartyStatusSchema) ]).optional(),
  quizPackId: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  creatorId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  quizPack: z.union([ z.lazy(() => QuizPackNullableRelationFilterSchema), z.lazy(() => QuizPackWhereInputSchema) ]).optional().nullable(),
  creator: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
  participants: z.lazy(() => PartyParticipantListRelationFilterSchema).optional(),
  notifications: z.lazy(() => NotificationListRelationFilterSchema).optional(),
}));

export default PartyWhereUniqueInputSchema;
