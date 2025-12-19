import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { GameTypeSchema } from './GameTypeSchema';

export const EnumGameTypeFieldUpdateOperationsInputSchema: z.ZodType<Prisma.EnumGameTypeFieldUpdateOperationsInput> = z.strictObject({
  set: z.lazy(() => GameTypeSchema).optional(),
});

export default EnumGameTypeFieldUpdateOperationsInputSchema;
