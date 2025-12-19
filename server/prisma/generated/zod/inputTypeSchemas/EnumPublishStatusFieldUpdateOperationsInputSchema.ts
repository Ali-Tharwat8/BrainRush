import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PublishStatusSchema } from './PublishStatusSchema';

export const EnumPublishStatusFieldUpdateOperationsInputSchema: z.ZodType<Prisma.EnumPublishStatusFieldUpdateOperationsInput> = z.strictObject({
  set: z.lazy(() => PublishStatusSchema).optional(),
});

export default EnumPublishStatusFieldUpdateOperationsInputSchema;
