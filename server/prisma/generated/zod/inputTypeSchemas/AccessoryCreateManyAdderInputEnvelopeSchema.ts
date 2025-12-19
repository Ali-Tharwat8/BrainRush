import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AccessoryCreateManyAdderInputSchema } from './AccessoryCreateManyAdderInputSchema';

export const AccessoryCreateManyAdderInputEnvelopeSchema: z.ZodType<Prisma.AccessoryCreateManyAdderInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => AccessoryCreateManyAdderInputSchema), z.lazy(() => AccessoryCreateManyAdderInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default AccessoryCreateManyAdderInputEnvelopeSchema;
