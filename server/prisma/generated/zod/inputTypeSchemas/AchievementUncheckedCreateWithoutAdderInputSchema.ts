import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { GameTypeSchema } from './GameTypeSchema';
import { UserUncheckedCreateNestedManyWithoutAchievementsInputSchema } from './UserUncheckedCreateNestedManyWithoutAchievementsInputSchema';

export const AchievementUncheckedCreateWithoutAdderInputSchema: z.ZodType<Prisma.AchievementUncheckedCreateWithoutAdderInput> = z.strictObject({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().optional(),
  photoUrl: z.string(),
  gameType: z.lazy(() => GameTypeSchema),
  score: z.number().int(),
  owners: z.lazy(() => UserUncheckedCreateNestedManyWithoutAchievementsInputSchema).optional(),
});

export default AchievementUncheckedCreateWithoutAdderInputSchema;
