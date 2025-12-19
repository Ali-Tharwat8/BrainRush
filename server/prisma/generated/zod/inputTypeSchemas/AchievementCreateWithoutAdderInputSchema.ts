import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { GameTypeSchema } from './GameTypeSchema';
import { UserCreateNestedManyWithoutAchievementsInputSchema } from './UserCreateNestedManyWithoutAchievementsInputSchema';

export const AchievementCreateWithoutAdderInputSchema: z.ZodType<Prisma.AchievementCreateWithoutAdderInput> = z.strictObject({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().optional(),
  photoUrl: z.string(),
  gameType: z.lazy(() => GameTypeSchema),
  score: z.number().int(),
  owners: z.lazy(() => UserCreateNestedManyWithoutAchievementsInputSchema).optional(),
});

export default AchievementCreateWithoutAdderInputSchema;
