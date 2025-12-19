import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AchievementScalarWhereInputSchema } from './AchievementScalarWhereInputSchema';
import { AchievementUpdateManyMutationInputSchema } from './AchievementUpdateManyMutationInputSchema';
import { AchievementUncheckedUpdateManyWithoutOwnersInputSchema } from './AchievementUncheckedUpdateManyWithoutOwnersInputSchema';

export const AchievementUpdateManyWithWhereWithoutOwnersInputSchema: z.ZodType<Prisma.AchievementUpdateManyWithWhereWithoutOwnersInput> = z.strictObject({
  where: z.lazy(() => AchievementScalarWhereInputSchema),
  data: z.union([ z.lazy(() => AchievementUpdateManyMutationInputSchema), z.lazy(() => AchievementUncheckedUpdateManyWithoutOwnersInputSchema) ]),
});

export default AchievementUpdateManyWithWhereWithoutOwnersInputSchema;
