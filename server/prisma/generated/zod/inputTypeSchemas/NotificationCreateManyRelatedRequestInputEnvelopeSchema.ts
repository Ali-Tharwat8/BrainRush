import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationCreateManyRelatedRequestInputSchema } from './NotificationCreateManyRelatedRequestInputSchema';

export const NotificationCreateManyRelatedRequestInputEnvelopeSchema: z.ZodType<Prisma.NotificationCreateManyRelatedRequestInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => NotificationCreateManyRelatedRequestInputSchema), z.lazy(() => NotificationCreateManyRelatedRequestInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default NotificationCreateManyRelatedRequestInputEnvelopeSchema;
