import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AchievementWhereUniqueInputSchema } from './AchievementWhereUniqueInputSchema';
import { AchievementUpdateWithoutAdderInputSchema } from './AchievementUpdateWithoutAdderInputSchema';
import { AchievementUncheckedUpdateWithoutAdderInputSchema } from './AchievementUncheckedUpdateWithoutAdderInputSchema';
import { AchievementCreateWithoutAdderInputSchema } from './AchievementCreateWithoutAdderInputSchema';
import { AchievementUncheckedCreateWithoutAdderInputSchema } from './AchievementUncheckedCreateWithoutAdderInputSchema';

export const AchievementUpsertWithWhereUniqueWithoutAdderInputSchema: z.ZodType<Prisma.AchievementUpsertWithWhereUniqueWithoutAdderInput> = z.strictObject({
  where: z.lazy(() => AchievementWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => AchievementUpdateWithoutAdderInputSchema), z.lazy(() => AchievementUncheckedUpdateWithoutAdderInputSchema) ]),
  create: z.union([ z.lazy(() => AchievementCreateWithoutAdderInputSchema), z.lazy(() => AchievementUncheckedCreateWithoutAdderInputSchema) ]),
});

export default AchievementUpsertWithWhereUniqueWithoutAdderInputSchema;
