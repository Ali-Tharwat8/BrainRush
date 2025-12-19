import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyCreateWithoutQuizPackInputSchema } from './PartyCreateWithoutQuizPackInputSchema';
import { PartyUncheckedCreateWithoutQuizPackInputSchema } from './PartyUncheckedCreateWithoutQuizPackInputSchema';
import { PartyCreateOrConnectWithoutQuizPackInputSchema } from './PartyCreateOrConnectWithoutQuizPackInputSchema';
import { PartyUpsertWithWhereUniqueWithoutQuizPackInputSchema } from './PartyUpsertWithWhereUniqueWithoutQuizPackInputSchema';
import { PartyCreateManyQuizPackInputEnvelopeSchema } from './PartyCreateManyQuizPackInputEnvelopeSchema';
import { PartyWhereUniqueInputSchema } from './PartyWhereUniqueInputSchema';
import { PartyUpdateWithWhereUniqueWithoutQuizPackInputSchema } from './PartyUpdateWithWhereUniqueWithoutQuizPackInputSchema';
import { PartyUpdateManyWithWhereWithoutQuizPackInputSchema } from './PartyUpdateManyWithWhereWithoutQuizPackInputSchema';
import { PartyScalarWhereInputSchema } from './PartyScalarWhereInputSchema';

export const PartyUncheckedUpdateManyWithoutQuizPackNestedInputSchema: z.ZodType<Prisma.PartyUncheckedUpdateManyWithoutQuizPackNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => PartyCreateWithoutQuizPackInputSchema), z.lazy(() => PartyCreateWithoutQuizPackInputSchema).array(), z.lazy(() => PartyUncheckedCreateWithoutQuizPackInputSchema), z.lazy(() => PartyUncheckedCreateWithoutQuizPackInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => PartyCreateOrConnectWithoutQuizPackInputSchema), z.lazy(() => PartyCreateOrConnectWithoutQuizPackInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => PartyUpsertWithWhereUniqueWithoutQuizPackInputSchema), z.lazy(() => PartyUpsertWithWhereUniqueWithoutQuizPackInputSchema).array() ]).optional(),
  createMany: z.lazy(() => PartyCreateManyQuizPackInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => PartyWhereUniqueInputSchema), z.lazy(() => PartyWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => PartyWhereUniqueInputSchema), z.lazy(() => PartyWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => PartyWhereUniqueInputSchema), z.lazy(() => PartyWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => PartyWhereUniqueInputSchema), z.lazy(() => PartyWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => PartyUpdateWithWhereUniqueWithoutQuizPackInputSchema), z.lazy(() => PartyUpdateWithWhereUniqueWithoutQuizPackInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => PartyUpdateManyWithWhereWithoutQuizPackInputSchema), z.lazy(() => PartyUpdateManyWithWhereWithoutQuizPackInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => PartyScalarWhereInputSchema), z.lazy(() => PartyScalarWhereInputSchema).array() ]).optional(),
});

export default PartyUncheckedUpdateManyWithoutQuizPackNestedInputSchema;
