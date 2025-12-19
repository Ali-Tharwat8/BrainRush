import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PrivateMessageCreateManySenderInputSchema } from './PrivateMessageCreateManySenderInputSchema';

export const PrivateMessageCreateManySenderInputEnvelopeSchema: z.ZodType<Prisma.PrivateMessageCreateManySenderInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => PrivateMessageCreateManySenderInputSchema), z.lazy(() => PrivateMessageCreateManySenderInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default PrivateMessageCreateManySenderInputEnvelopeSchema;
