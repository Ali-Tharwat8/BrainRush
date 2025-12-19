import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationCreateManyRelatedPartyInputSchema } from './NotificationCreateManyRelatedPartyInputSchema';

export const NotificationCreateManyRelatedPartyInputEnvelopeSchema: z.ZodType<Prisma.NotificationCreateManyRelatedPartyInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => NotificationCreateManyRelatedPartyInputSchema), z.lazy(() => NotificationCreateManyRelatedPartyInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default NotificationCreateManyRelatedPartyInputEnvelopeSchema;
