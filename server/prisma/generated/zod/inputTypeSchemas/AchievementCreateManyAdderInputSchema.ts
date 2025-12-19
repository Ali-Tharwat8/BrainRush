import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { GameTypeSchema } from './GameTypeSchema';

export const AchievementCreateManyAdderInputSchema: z.ZodType<Prisma.AchievementCreateManyAdderInput> = z.strictObject({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().optional(),
  photoUrl: z.string(),
  gameType: z.lazy(() => GameTypeSchema),
  score: z.number().int(),
});

export default AchievementCreateManyAdderInputSchema;
