import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFieldUpdateOperationsInputSchema } from './StringFieldUpdateOperationsInputSchema';
import { GameTypeSchema } from './GameTypeSchema';
import { EnumGameTypeFieldUpdateOperationsInputSchema } from './EnumGameTypeFieldUpdateOperationsInputSchema';
import { IntFieldUpdateOperationsInputSchema } from './IntFieldUpdateOperationsInputSchema';
import { UserUncheckedUpdateManyWithoutAchievementsNestedInputSchema } from './UserUncheckedUpdateManyWithoutAchievementsNestedInputSchema';

export const AchievementUncheckedUpdateWithoutAdderInputSchema: z.ZodType<Prisma.AchievementUncheckedUpdateWithoutAdderInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  photoUrl: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  gameType: z.union([ z.lazy(() => GameTypeSchema), z.lazy(() => EnumGameTypeFieldUpdateOperationsInputSchema) ]).optional(),
  score: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  owners: z.lazy(() => UserUncheckedUpdateManyWithoutAchievementsNestedInputSchema).optional(),
});

export default AchievementUncheckedUpdateWithoutAdderInputSchema;
