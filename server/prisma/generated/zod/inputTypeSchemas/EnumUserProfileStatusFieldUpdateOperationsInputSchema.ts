import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserProfileStatusSchema } from './UserProfileStatusSchema';

export const EnumUserProfileStatusFieldUpdateOperationsInputSchema: z.ZodType<Prisma.EnumUserProfileStatusFieldUpdateOperationsInput> = z.strictObject({
  set: z.lazy(() => UserProfileStatusSchema).optional(),
});

export default EnumUserProfileStatusFieldUpdateOperationsInputSchema;
