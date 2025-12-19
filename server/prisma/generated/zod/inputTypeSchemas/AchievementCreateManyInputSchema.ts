import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { GameTypeSchema } from './GameTypeSchema';

export const AchievementCreateManyInputSchema: z.ZodType<Prisma.AchievementCreateManyInput> = z.strictObject({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().optional(),
  photoUrl: z.string(),
  gameType: z.lazy(() => GameTypeSchema),
  score: z.number().int(),
  adderId: z.string().optional().nullable(),
});

export default AchievementCreateManyInputSchema;
