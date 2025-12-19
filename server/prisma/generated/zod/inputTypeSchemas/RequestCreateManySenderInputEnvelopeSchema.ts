import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestCreateManySenderInputSchema } from './RequestCreateManySenderInputSchema';

export const RequestCreateManySenderInputEnvelopeSchema: z.ZodType<Prisma.RequestCreateManySenderInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => RequestCreateManySenderInputSchema), z.lazy(() => RequestCreateManySenderInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default RequestCreateManySenderInputEnvelopeSchema;
