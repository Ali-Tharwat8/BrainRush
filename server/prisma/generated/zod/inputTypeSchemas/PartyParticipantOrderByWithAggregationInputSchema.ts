import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';
import { PartyParticipantCountOrderByAggregateInputSchema } from './PartyParticipantCountOrderByAggregateInputSchema';
import { PartyParticipantAvgOrderByAggregateInputSchema } from './PartyParticipantAvgOrderByAggregateInputSchema';
import { PartyParticipantMaxOrderByAggregateInputSchema } from './PartyParticipantMaxOrderByAggregateInputSchema';
import { PartyParticipantMinOrderByAggregateInputSchema } from './PartyParticipantMinOrderByAggregateInputSchema';
import { PartyParticipantSumOrderByAggregateInputSchema } from './PartyParticipantSumOrderByAggregateInputSchema';

export const PartyParticipantOrderByWithAggregationInputSchema: z.ZodType<Prisma.PartyParticipantOrderByWithAggregationInput> = z.strictObject({
  userId: z.lazy(() => SortOrderSchema).optional(),
  partyRoomCode: z.lazy(() => SortOrderSchema).optional(),
  isHost: z.lazy(() => SortOrderSchema).optional(),
  score: z.lazy(() => SortOrderSchema).optional(),
  joinedAt: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => PartyParticipantCountOrderByAggregateInputSchema).optional(),
  _avg: z.lazy(() => PartyParticipantAvgOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => PartyParticipantMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => PartyParticipantMinOrderByAggregateInputSchema).optional(),
  _sum: z.lazy(() => PartyParticipantSumOrderByAggregateInputSchema).optional(),
});

export default PartyParticipantOrderByWithAggregationInputSchema;
