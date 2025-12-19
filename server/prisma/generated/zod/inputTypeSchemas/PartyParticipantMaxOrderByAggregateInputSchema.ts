import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const PartyParticipantMaxOrderByAggregateInputSchema: z.ZodType<Prisma.PartyParticipantMaxOrderByAggregateInput> = z.strictObject({
  userId: z.lazy(() => SortOrderSchema).optional(),
  partyRoomCode: z.lazy(() => SortOrderSchema).optional(),
  isHost: z.lazy(() => SortOrderSchema).optional(),
  score: z.lazy(() => SortOrderSchema).optional(),
  joinedAt: z.lazy(() => SortOrderSchema).optional(),
});

export default PartyParticipantMaxOrderByAggregateInputSchema;
