import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AchievementCreateManyAdderInputSchema } from './AchievementCreateManyAdderInputSchema';

export const AchievementCreateManyAdderInputEnvelopeSchema: z.ZodType<Prisma.AchievementCreateManyAdderInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => AchievementCreateManyAdderInputSchema), z.lazy(() => AchievementCreateManyAdderInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default AchievementCreateManyAdderInputEnvelopeSchema;
