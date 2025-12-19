import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationCreateManyCauserUserInputSchema } from './NotificationCreateManyCauserUserInputSchema';

export const NotificationCreateManyCauserUserInputEnvelopeSchema: z.ZodType<Prisma.NotificationCreateManyCauserUserInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => NotificationCreateManyCauserUserInputSchema), z.lazy(() => NotificationCreateManyCauserUserInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default NotificationCreateManyCauserUserInputEnvelopeSchema;
