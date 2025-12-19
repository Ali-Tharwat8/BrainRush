import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AchievementWhereUniqueInputSchema } from './AchievementWhereUniqueInputSchema';
import { AchievementUpdateWithoutOwnersInputSchema } from './AchievementUpdateWithoutOwnersInputSchema';
import { AchievementUncheckedUpdateWithoutOwnersInputSchema } from './AchievementUncheckedUpdateWithoutOwnersInputSchema';

export const AchievementUpdateWithWhereUniqueWithoutOwnersInputSchema: z.ZodType<Prisma.AchievementUpdateWithWhereUniqueWithoutOwnersInput> = z.strictObject({
  where: z.lazy(() => AchievementWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => AchievementUpdateWithoutOwnersInputSchema), z.lazy(() => AchievementUncheckedUpdateWithoutOwnersInputSchema) ]),
});

export default AchievementUpdateWithWhereUniqueWithoutOwnersInputSchema;
