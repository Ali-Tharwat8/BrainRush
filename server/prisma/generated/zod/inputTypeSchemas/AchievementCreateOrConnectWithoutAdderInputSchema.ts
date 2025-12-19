import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AchievementWhereUniqueInputSchema } from './AchievementWhereUniqueInputSchema';
import { AchievementCreateWithoutAdderInputSchema } from './AchievementCreateWithoutAdderInputSchema';
import { AchievementUncheckedCreateWithoutAdderInputSchema } from './AchievementUncheckedCreateWithoutAdderInputSchema';

export const AchievementCreateOrConnectWithoutAdderInputSchema: z.ZodType<Prisma.AchievementCreateOrConnectWithoutAdderInput> = z.strictObject({
  where: z.lazy(() => AchievementWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => AchievementCreateWithoutAdderInputSchema), z.lazy(() => AchievementUncheckedCreateWithoutAdderInputSchema) ]),
});

export default AchievementCreateOrConnectWithoutAdderInputSchema;
