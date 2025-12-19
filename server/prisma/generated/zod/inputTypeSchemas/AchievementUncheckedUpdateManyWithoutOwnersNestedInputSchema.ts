import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AchievementCreateWithoutOwnersInputSchema } from './AchievementCreateWithoutOwnersInputSchema';
import { AchievementUncheckedCreateWithoutOwnersInputSchema } from './AchievementUncheckedCreateWithoutOwnersInputSchema';
import { AchievementCreateOrConnectWithoutOwnersInputSchema } from './AchievementCreateOrConnectWithoutOwnersInputSchema';
import { AchievementUpsertWithWhereUniqueWithoutOwnersInputSchema } from './AchievementUpsertWithWhereUniqueWithoutOwnersInputSchema';
import { AchievementWhereUniqueInputSchema } from './AchievementWhereUniqueInputSchema';
import { AchievementUpdateWithWhereUniqueWithoutOwnersInputSchema } from './AchievementUpdateWithWhereUniqueWithoutOwnersInputSchema';
import { AchievementUpdateManyWithWhereWithoutOwnersInputSchema } from './AchievementUpdateManyWithWhereWithoutOwnersInputSchema';
import { AchievementScalarWhereInputSchema } from './AchievementScalarWhereInputSchema';

export const AchievementUncheckedUpdateManyWithoutOwnersNestedInputSchema: z.ZodType<Prisma.AchievementUncheckedUpdateManyWithoutOwnersNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => AchievementCreateWithoutOwnersInputSchema), z.lazy(() => AchievementCreateWithoutOwnersInputSchema).array(), z.lazy(() => AchievementUncheckedCreateWithoutOwnersInputSchema), z.lazy(() => AchievementUncheckedCreateWithoutOwnersInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => AchievementCreateOrConnectWithoutOwnersInputSchema), z.lazy(() => AchievementCreateOrConnectWithoutOwnersInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => AchievementUpsertWithWhereUniqueWithoutOwnersInputSchema), z.lazy(() => AchievementUpsertWithWhereUniqueWithoutOwnersInputSchema).array() ]).optional(),
  set: z.union([ z.lazy(() => AchievementWhereUniqueInputSchema), z.lazy(() => AchievementWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => AchievementWhereUniqueInputSchema), z.lazy(() => AchievementWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => AchievementWhereUniqueInputSchema), z.lazy(() => AchievementWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => AchievementWhereUniqueInputSchema), z.lazy(() => AchievementWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => AchievementUpdateWithWhereUniqueWithoutOwnersInputSchema), z.lazy(() => AchievementUpdateWithWhereUniqueWithoutOwnersInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => AchievementUpdateManyWithWhereWithoutOwnersInputSchema), z.lazy(() => AchievementUpdateManyWithWhereWithoutOwnersInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => AchievementScalarWhereInputSchema), z.lazy(() => AchievementScalarWhereInputSchema).array() ]).optional(),
});

export default AchievementUncheckedUpdateManyWithoutOwnersNestedInputSchema;
