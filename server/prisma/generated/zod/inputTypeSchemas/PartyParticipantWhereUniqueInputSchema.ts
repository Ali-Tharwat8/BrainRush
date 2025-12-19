import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyParticipantUserIdPartyRoomCodeCompoundUniqueInputSchema } from './PartyParticipantUserIdPartyRoomCodeCompoundUniqueInputSchema';
import { PartyParticipantWhereInputSchema } from './PartyParticipantWhereInputSchema';
import { StringFilterSchema } from './StringFilterSchema';
import { BoolFilterSchema } from './BoolFilterSchema';
import { IntFilterSchema } from './IntFilterSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { UserRelationFilterSchema } from './UserRelationFilterSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { PartyRelationFilterSchema } from './PartyRelationFilterSchema';
import { PartyWhereInputSchema } from './PartyWhereInputSchema';

export const PartyParticipantWhereUniqueInputSchema: z.ZodType<Prisma.PartyParticipantWhereUniqueInput> = z.object({
  userId_partyRoomCode: z.lazy(() => PartyParticipantUserIdPartyRoomCodeCompoundUniqueInputSchema),
})
.and(z.strictObject({
  userId_partyRoomCode: z.lazy(() => PartyParticipantUserIdPartyRoomCodeCompoundUniqueInputSchema).optional(),
  AND: z.union([ z.lazy(() => PartyParticipantWhereInputSchema), z.lazy(() => PartyParticipantWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => PartyParticipantWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => PartyParticipantWhereInputSchema), z.lazy(() => PartyParticipantWhereInputSchema).array() ]).optional(),
  userId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  partyRoomCode: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  isHost: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  score: z.union([ z.lazy(() => IntFilterSchema), z.number().int() ]).optional(),
  joinedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  user: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
  party: z.union([ z.lazy(() => PartyRelationFilterSchema), z.lazy(() => PartyWhereInputSchema) ]).optional(),
}));

export default PartyParticipantWhereUniqueInputSchema;
