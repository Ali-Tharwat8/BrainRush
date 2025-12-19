import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const PartyParticipantOrderByRelationAggregateInputSchema: z.ZodType<Prisma.PartyParticipantOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export default PartyParticipantOrderByRelationAggregateInputSchema;
