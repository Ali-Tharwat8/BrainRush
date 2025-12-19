import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AchievementWhereUniqueInputSchema } from './AchievementWhereUniqueInputSchema';
import { AchievementCreateWithoutOwnersInputSchema } from './AchievementCreateWithoutOwnersInputSchema';
import { AchievementUncheckedCreateWithoutOwnersInputSchema } from './AchievementUncheckedCreateWithoutOwnersInputSchema';

export const AchievementCreateOrConnectWithoutOwnersInputSchema: z.ZodType<Prisma.AchievementCreateOrConnectWithoutOwnersInput> = z.strictObject({
  where: z.lazy(() => AchievementWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => AchievementCreateWithoutOwnersInputSchema), z.lazy(() => AchievementUncheckedCreateWithoutOwnersInputSchema) ]),
});

export default AchievementCreateOrConnectWithoutOwnersInputSchema;
