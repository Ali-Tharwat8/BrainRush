import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { GameTypeSchema } from './GameTypeSchema';
import { UserCreateNestedOneWithoutAddedAchievementsInputSchema } from './UserCreateNestedOneWithoutAddedAchievementsInputSchema';

export const AchievementCreateWithoutOwnersInputSchema: z.ZodType<Prisma.AchievementCreateWithoutOwnersInput> = z.strictObject({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().optional(),
  photoUrl: z.string(),
  gameType: z.lazy(() => GameTypeSchema),
  score: z.number().int(),
  adder: z.lazy(() => UserCreateNestedOneWithoutAddedAchievementsInputSchema).optional(),
});

export default AchievementCreateWithoutOwnersInputSchema;
