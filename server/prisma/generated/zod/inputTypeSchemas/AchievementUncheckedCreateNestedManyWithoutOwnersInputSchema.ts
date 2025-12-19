import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AchievementCreateWithoutOwnersInputSchema } from './AchievementCreateWithoutOwnersInputSchema';
import { AchievementUncheckedCreateWithoutOwnersInputSchema } from './AchievementUncheckedCreateWithoutOwnersInputSchema';
import { AchievementCreateOrConnectWithoutOwnersInputSchema } from './AchievementCreateOrConnectWithoutOwnersInputSchema';
import { AchievementWhereUniqueInputSchema } from './AchievementWhereUniqueInputSchema';

export const AchievementUncheckedCreateNestedManyWithoutOwnersInputSchema: z.ZodType<Prisma.AchievementUncheckedCreateNestedManyWithoutOwnersInput> = z.strictObject({
  create: z.union([ z.lazy(() => AchievementCreateWithoutOwnersInputSchema), z.lazy(() => AchievementCreateWithoutOwnersInputSchema).array(), z.lazy(() => AchievementUncheckedCreateWithoutOwnersInputSchema), z.lazy(() => AchievementUncheckedCreateWithoutOwnersInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => AchievementCreateOrConnectWithoutOwnersInputSchema), z.lazy(() => AchievementCreateOrConnectWithoutOwnersInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => AchievementWhereUniqueInputSchema), z.lazy(() => AchievementWhereUniqueInputSchema).array() ]).optional(),
});

export default AchievementUncheckedCreateNestedManyWithoutOwnersInputSchema;
