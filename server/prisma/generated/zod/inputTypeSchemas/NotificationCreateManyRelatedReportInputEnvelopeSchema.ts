import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationCreateManyRelatedReportInputSchema } from './NotificationCreateManyRelatedReportInputSchema';

export const NotificationCreateManyRelatedReportInputEnvelopeSchema: z.ZodType<Prisma.NotificationCreateManyRelatedReportInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => NotificationCreateManyRelatedReportInputSchema), z.lazy(() => NotificationCreateManyRelatedReportInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default NotificationCreateManyRelatedReportInputEnvelopeSchema;
