import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';
import { QuizPackOrderByWithRelationInputSchema } from './QuizPackOrderByWithRelationInputSchema';
import { UserOrderByWithRelationInputSchema } from './UserOrderByWithRelationInputSchema';
import { NotificationOrderByRelationAggregateInputSchema } from './NotificationOrderByRelationAggregateInputSchema';

export const RequestOrderByWithRelationInputSchema: z.ZodType<Prisma.RequestOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  creationDate: z.lazy(() => SortOrderSchema).optional(),
  quizPackId: z.lazy(() => SortOrderSchema).optional(),
  senderId: z.lazy(() => SortOrderSchema).optional(),
  quizPack: z.lazy(() => QuizPackOrderByWithRelationInputSchema).optional(),
  sender: z.lazy(() => UserOrderByWithRelationInputSchema).optional(),
  notifications: z.lazy(() => NotificationOrderByRelationAggregateInputSchema).optional(),
});

export default RequestOrderByWithRelationInputSchema;
