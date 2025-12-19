import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const PartyParticipantSumOrderByAggregateInputSchema: z.ZodType<Prisma.PartyParticipantSumOrderByAggregateInput> = z.strictObject({
  score: z.lazy(() => SortOrderSchema).optional(),
});

export default PartyParticipantSumOrderByAggregateInputSchema;
