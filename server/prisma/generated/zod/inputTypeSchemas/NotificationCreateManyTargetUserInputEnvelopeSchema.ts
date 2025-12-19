import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationCreateManyTargetUserInputSchema } from './NotificationCreateManyTargetUserInputSchema';

export const NotificationCreateManyTargetUserInputEnvelopeSchema: z.ZodType<Prisma.NotificationCreateManyTargetUserInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => NotificationCreateManyTargetUserInputSchema), z.lazy(() => NotificationCreateManyTargetUserInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default NotificationCreateManyTargetUserInputEnvelopeSchema;
