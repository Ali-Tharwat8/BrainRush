import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AchievementCreateWithoutAdderInputSchema } from './AchievementCreateWithoutAdderInputSchema';
import { AchievementUncheckedCreateWithoutAdderInputSchema } from './AchievementUncheckedCreateWithoutAdderInputSchema';
import { AchievementCreateOrConnectWithoutAdderInputSchema } from './AchievementCreateOrConnectWithoutAdderInputSchema';
import { AchievementCreateManyAdderInputEnvelopeSchema } from './AchievementCreateManyAdderInputEnvelopeSchema';
import { AchievementWhereUniqueInputSchema } from './AchievementWhereUniqueInputSchema';

export const AchievementUncheckedCreateNestedManyWithoutAdderInputSchema: z.ZodType<Prisma.AchievementUncheckedCreateNestedManyWithoutAdderInput> = z.strictObject({
  create: z.union([ z.lazy(() => AchievementCreateWithoutAdderInputSchema), z.lazy(() => AchievementCreateWithoutAdderInputSchema).array(), z.lazy(() => AchievementUncheckedCreateWithoutAdderInputSchema), z.lazy(() => AchievementUncheckedCreateWithoutAdderInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => AchievementCreateOrConnectWithoutAdderInputSchema), z.lazy(() => AchievementCreateOrConnectWithoutAdderInputSchema).array() ]).optional(),
  createMany: z.lazy(() => AchievementCreateManyAdderInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => AchievementWhereUniqueInputSchema), z.lazy(() => AchievementWhereUniqueInputSchema).array() ]).optional(),
});

export default AchievementUncheckedCreateNestedManyWithoutAdderInputSchema;
