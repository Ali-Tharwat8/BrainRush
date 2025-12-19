import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringWithAggregatesFilterSchema } from './StringWithAggregatesFilterSchema';
import { BoolWithAggregatesFilterSchema } from './BoolWithAggregatesFilterSchema';
import { IntWithAggregatesFilterSchema } from './IntWithAggregatesFilterSchema';
import { DateTimeWithAggregatesFilterSchema } from './DateTimeWithAggregatesFilterSchema';

export const PartyParticipantScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.PartyParticipantScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => PartyParticipantScalarWhereWithAggregatesInputSchema), z.lazy(() => PartyParticipantScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => PartyParticipantScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => PartyParticipantScalarWhereWithAggregatesInputSchema), z.lazy(() => PartyParticipantScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  userId: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  partyRoomCode: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  isHost: z.union([ z.lazy(() => BoolWithAggregatesFilterSchema), z.boolean() ]).optional(),
  score: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  joinedAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
});

export default PartyParticipantScalarWhereWithAggregatesInputSchema;
