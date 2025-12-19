import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AchievementScalarWhereInputSchema } from './AchievementScalarWhereInputSchema';
import { AchievementUpdateManyMutationInputSchema } from './AchievementUpdateManyMutationInputSchema';
import { AchievementUncheckedUpdateManyWithoutAdderInputSchema } from './AchievementUncheckedUpdateManyWithoutAdderInputSchema';

export const AchievementUpdateManyWithWhereWithoutAdderInputSchema: z.ZodType<Prisma.AchievementUpdateManyWithWhereWithoutAdderInput> = z.strictObject({
  where: z.lazy(() => AchievementScalarWhereInputSchema),
  data: z.union([ z.lazy(() => AchievementUpdateManyMutationInputSchema), z.lazy(() => AchievementUncheckedUpdateManyWithoutAdderInputSchema) ]),
});

export default AchievementUpdateManyWithWhereWithoutAdderInputSchema;
