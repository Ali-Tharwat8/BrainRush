import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const PartyParticipantAvgOrderByAggregateInputSchema: z.ZodType<Prisma.PartyParticipantAvgOrderByAggregateInput> = z.strictObject({
  score: z.lazy(() => SortOrderSchema).optional(),
});

export default PartyParticipantAvgOrderByAggregateInputSchema;
