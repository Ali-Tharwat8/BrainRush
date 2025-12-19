import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AchievementWhereUniqueInputSchema } from './AchievementWhereUniqueInputSchema';
import { AchievementUpdateWithoutOwnersInputSchema } from './AchievementUpdateWithoutOwnersInputSchema';
import { AchievementUncheckedUpdateWithoutOwnersInputSchema } from './AchievementUncheckedUpdateWithoutOwnersInputSchema';
import { AchievementCreateWithoutOwnersInputSchema } from './AchievementCreateWithoutOwnersInputSchema';
import { AchievementUncheckedCreateWithoutOwnersInputSchema } from './AchievementUncheckedCreateWithoutOwnersInputSchema';

export const AchievementUpsertWithWhereUniqueWithoutOwnersInputSchema: z.ZodType<Prisma.AchievementUpsertWithWhereUniqueWithoutOwnersInput> = z.strictObject({
  where: z.lazy(() => AchievementWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => AchievementUpdateWithoutOwnersInputSchema), z.lazy(() => AchievementUncheckedUpdateWithoutOwnersInputSchema) ]),
  create: z.union([ z.lazy(() => AchievementCreateWithoutOwnersInputSchema), z.lazy(() => AchievementUncheckedCreateWithoutOwnersInputSchema) ]),
});

export default AchievementUpsertWithWhereUniqueWithoutOwnersInputSchema;
