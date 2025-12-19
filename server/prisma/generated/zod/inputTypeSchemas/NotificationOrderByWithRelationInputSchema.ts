import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';
import { SortOrderInputSchema } from './SortOrderInputSchema';
import { UserOrderByWithRelationInputSchema } from './UserOrderByWithRelationInputSchema';
import { PartyOrderByWithRelationInputSchema } from './PartyOrderByWithRelationInputSchema';
import { ReportOrderByWithRelationInputSchema } from './ReportOrderByWithRelationInputSchema';
import { RequestOrderByWithRelationInputSchema } from './RequestOrderByWithRelationInputSchema';

export const NotificationOrderByWithRelationInputSchema: z.ZodType<Prisma.NotificationOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  type: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  content: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  targetId: z.lazy(() => SortOrderSchema).optional(),
  causerId: z.lazy(() => SortOrderSchema).optional(),
  partyRoomCode: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  reportId: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  requestId: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  targetUser: z.lazy(() => UserOrderByWithRelationInputSchema).optional(),
  causerUser: z.lazy(() => UserOrderByWithRelationInputSchema).optional(),
  relatedParty: z.lazy(() => PartyOrderByWithRelationInputSchema).optional(),
  relatedReport: z.lazy(() => ReportOrderByWithRelationInputSchema).optional(),
  relatedRequest: z.lazy(() => RequestOrderByWithRelationInputSchema).optional(),
});

export default NotificationOrderByWithRelationInputSchema;
