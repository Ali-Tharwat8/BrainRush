import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFilterSchema } from './StringFilterSchema';
import { BoolFilterSchema } from './BoolFilterSchema';
import { IntFilterSchema } from './IntFilterSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';

export const PartyParticipantScalarWhereInputSchema: z.ZodType<Prisma.PartyParticipantScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => PartyParticipantScalarWhereInputSchema), z.lazy(() => PartyParticipantScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => PartyParticipantScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => PartyParticipantScalarWhereInputSchema), z.lazy(() => PartyParticipantScalarWhereInputSchema).array() ]).optional(),
  userId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  partyRoomCode: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  isHost: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  score: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  joinedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
});

export default PartyParticipantScalarWhereInputSchema;
