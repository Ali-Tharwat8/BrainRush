import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PrivateMessageCreateManyReceiverInputSchema } from './PrivateMessageCreateManyReceiverInputSchema';

export const PrivateMessageCreateManyReceiverInputEnvelopeSchema: z.ZodType<Prisma.PrivateMessageCreateManyReceiverInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => PrivateMessageCreateManyReceiverInputSchema), z.lazy(() => PrivateMessageCreateManyReceiverInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default PrivateMessageCreateManyReceiverInputEnvelopeSchema;
