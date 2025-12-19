import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { GameTypeSchema } from './GameTypeSchema';
import { UserCreateNestedOneWithoutAddedAchievementsInputSchema } from './UserCreateNestedOneWithoutAddedAchievementsInputSchema';
import { UserCreateNestedManyWithoutAchievementsInputSchema } from './UserCreateNestedManyWithoutAchievementsInputSchema';

export const AchievementCreateInputSchema: z.ZodType<Prisma.AchievementCreateInput> = z.strictObject({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().optional(),
  photoUrl: z.string(),
  gameType: z.lazy(() => GameTypeSchema),
  score: z.number().int(),
  adder: z.lazy(() => UserCreateNestedOneWithoutAddedAchievementsInputSchema).optional(),
  owners: z.lazy(() => UserCreateNestedManyWithoutAchievementsInputSchema).optional(),
});

export default AchievementCreateInputSchema;
