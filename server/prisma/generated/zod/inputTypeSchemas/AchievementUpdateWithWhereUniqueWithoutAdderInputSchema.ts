import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AchievementWhereUniqueInputSchema } from './AchievementWhereUniqueInputSchema';
import { AchievementUpdateWithoutAdderInputSchema } from './AchievementUpdateWithoutAdderInputSchema';
import { AchievementUncheckedUpdateWithoutAdderInputSchema } from './AchievementUncheckedUpdateWithoutAdderInputSchema';

export const AchievementUpdateWithWhereUniqueWithoutAdderInputSchema: z.ZodType<Prisma.AchievementUpdateWithWhereUniqueWithoutAdderInput> = z.strictObject({
  where: z.lazy(() => AchievementWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => AchievementUpdateWithoutAdderInputSchema), z.lazy(() => AchievementUncheckedUpdateWithoutAdderInputSchema) ]),
});

export default AchievementUpdateWithWhereUniqueWithoutAdderInputSchema;
