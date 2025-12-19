import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestStatusSchema } from './RequestStatusSchema';

export const RequestCreateManySenderInputSchema: z.ZodType<Prisma.RequestCreateManySenderInput> = z.strictObject({
  id: z.string().optional(),
  status: z.lazy(() => RequestStatusSchema).optional(),
  creationDate: z.coerce.date().optional(),
  quizPackId: z.string(),
});

export default RequestCreateManySenderInputSchema;
