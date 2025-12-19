import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFieldUpdateOperationsInputSchema } from './StringFieldUpdateOperationsInputSchema';
import { GameTypeSchema } from './GameTypeSchema';
import { EnumGameTypeFieldUpdateOperationsInputSchema } from './EnumGameTypeFieldUpdateOperationsInputSchema';
import { IntFieldUpdateOperationsInputSchema } from './IntFieldUpdateOperationsInputSchema';
import { UserUpdateOneWithoutAddedAchievementsNestedInputSchema } from './UserUpdateOneWithoutAddedAchievementsNestedInputSchema';

export const AchievementUpdateWithoutOwnersInputSchema: z.ZodType<Prisma.AchievementUpdateWithoutOwnersInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  photoUrl: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  gameType: z.union([ z.lazy(() => GameTypeSchema), z.lazy(() => EnumGameTypeFieldUpdateOperationsInputSchema) ]).optional(),
  score: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  adder: z.lazy(() => UserUpdateOneWithoutAddedAchievementsNestedInputSchema).optional(),
});

export default AchievementUpdateWithoutOwnersInputSchema;
