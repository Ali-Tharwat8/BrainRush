import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';
import { UserOrderByWithRelationInputSchema } from './UserOrderByWithRelationInputSchema';
import { PartyOrderByWithRelationInputSchema } from './PartyOrderByWithRelationInputSchema';

export const PartyParticipantOrderByWithRelationInputSchema: z.ZodType<Prisma.PartyParticipantOrderByWithRelationInput> = z.strictObject({
  userId: z.lazy(() => SortOrderSchema).optional(),
  partyRoomCode: z.lazy(() => SortOrderSchema).optional(),
  isHost: z.lazy(() => SortOrderSchema).optional(),
  score: z.lazy(() => SortOrderSchema).optional(),
  joinedAt: z.lazy(() => SortOrderSchema).optional(),
  user: z.lazy(() => UserOrderByWithRelationInputSchema).optional(),
  party: z.lazy(() => PartyOrderByWithRelationInputSchema).optional(),
});

export default PartyParticipantOrderByWithRelationInputSchema;
