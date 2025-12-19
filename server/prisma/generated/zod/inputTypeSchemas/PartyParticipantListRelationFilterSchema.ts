import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyParticipantWhereInputSchema } from './PartyParticipantWhereInputSchema';

export const PartyParticipantListRelationFilterSchema: z.ZodType<Prisma.PartyParticipantListRelationFilter> = z.strictObject({
  every: z.lazy(() => PartyParticipantWhereInputSchema).optional(),
  some: z.lazy(() => PartyParticipantWhereInputSchema).optional(),
  none: z.lazy(() => PartyParticipantWhereInputSchema).optional(),
});

export default PartyParticipantListRelationFilterSchema;
