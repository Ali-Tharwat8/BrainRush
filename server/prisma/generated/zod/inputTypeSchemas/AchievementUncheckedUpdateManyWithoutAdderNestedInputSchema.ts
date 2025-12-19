import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AchievementCreateWithoutAdderInputSchema } from './AchievementCreateWithoutAdderInputSchema';
import { AchievementUncheckedCreateWithoutAdderInputSchema } from './AchievementUncheckedCreateWithoutAdderInputSchema';
import { AchievementCreateOrConnectWithoutAdderInputSchema } from './AchievementCreateOrConnectWithoutAdderInputSchema';
import { AchievementUpsertWithWhereUniqueWithoutAdderInputSchema } from './AchievementUpsertWithWhereUniqueWithoutAdderInputSchema';
import { AchievementCreateManyAdderInputEnvelopeSchema } from './AchievementCreateManyAdderInputEnvelopeSchema';
import { AchievementWhereUniqueInputSchema } from './AchievementWhereUniqueInputSchema';
import { AchievementUpdateWithWhereUniqueWithoutAdderInputSchema } from './AchievementUpdateWithWhereUniqueWithoutAdderInputSchema';
import { AchievementUpdateManyWithWhereWithoutAdderInputSchema } from './AchievementUpdateManyWithWhereWithoutAdderInputSchema';
import { AchievementScalarWhereInputSchema } from './AchievementScalarWhereInputSchema';

export const AchievementUncheckedUpdateManyWithoutAdderNestedInputSchema: z.ZodType<Prisma.AchievementUncheckedUpdateManyWithoutAdderNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => AchievementCreateWithoutAdderInputSchema), z.lazy(() => AchievementCreateWithoutAdderInputSchema).array(), z.lazy(() => AchievementUncheckedCreateWithoutAdderInputSchema), z.lazy(() => AchievementUncheckedCreateWithoutAdderInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => AchievementCreateOrConnectWithoutAdderInputSchema), z.lazy(() => AchievementCreateOrConnectWithoutAdderInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => AchievementUpsertWithWhereUniqueWithoutAdderInputSchema), z.lazy(() => AchievementUpsertWithWhereUniqueWithoutAdderInputSchema).array() ]).optional(),
  createMany: z.lazy(() => AchievementCreateManyAdderInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => AchievementWhereUniqueInputSchema), z.lazy(() => AchievementWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => AchievementWhereUniqueInputSchema), z.lazy(() => AchievementWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => AchievementWhereUniqueInputSchema), z.lazy(() => AchievementWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => AchievementWhereUniqueInputSchema), z.lazy(() => AchievementWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => AchievementUpdateWithWhereUniqueWithoutAdderInputSchema), z.lazy(() => AchievementUpdateWithWhereUniqueWithoutAdderInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => AchievementUpdateManyWithWhereWithoutAdderInputSchema), z.lazy(() => AchievementUpdateManyWithWhereWithoutAdderInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => AchievementScalarWhereInputSchema), z.lazy(() => AchievementScalarWhereInputSchema).array() ]).optional(),
});

export default AchievementUncheckedUpdateManyWithoutAdderNestedInputSchema;
