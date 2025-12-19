import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyCreateWithoutCreatorInputSchema } from './PartyCreateWithoutCreatorInputSchema';
import { PartyUncheckedCreateWithoutCreatorInputSchema } from './PartyUncheckedCreateWithoutCreatorInputSchema';
import { PartyCreateOrConnectWithoutCreatorInputSchema } from './PartyCreateOrConnectWithoutCreatorInputSchema';
import { PartyUpsertWithWhereUniqueWithoutCreatorInputSchema } from './PartyUpsertWithWhereUniqueWithoutCreatorInputSchema';
import { PartyCreateManyCreatorInputEnvelopeSchema } from './PartyCreateManyCreatorInputEnvelopeSchema';
import { PartyWhereUniqueInputSchema } from './PartyWhereUniqueInputSchema';
import { PartyUpdateWithWhereUniqueWithoutCreatorInputSchema } from './PartyUpdateWithWhereUniqueWithoutCreatorInputSchema';
import { PartyUpdateManyWithWhereWithoutCreatorInputSchema } from './PartyUpdateManyWithWhereWithoutCreatorInputSchema';
import { PartyScalarWhereInputSchema } from './PartyScalarWhereInputSchema';

export const PartyUncheckedUpdateManyWithoutCreatorNestedInputSchema: z.ZodType<Prisma.PartyUncheckedUpdateManyWithoutCreatorNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => PartyCreateWithoutCreatorInputSchema), z.lazy(() => PartyCreateWithoutCreatorInputSchema).array(), z.lazy(() => PartyUncheckedCreateWithoutCreatorInputSchema), z.lazy(() => PartyUncheckedCreateWithoutCreatorInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => PartyCreateOrConnectWithoutCreatorInputSchema), z.lazy(() => PartyCreateOrConnectWithoutCreatorInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => PartyUpsertWithWhereUniqueWithoutCreatorInputSchema), z.lazy(() => PartyUpsertWithWhereUniqueWithoutCreatorInputSchema).array() ]).optional(),
  createMany: z.lazy(() => PartyCreateManyCreatorInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => PartyWhereUniqueInputSchema), z.lazy(() => PartyWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => PartyWhereUniqueInputSchema), z.lazy(() => PartyWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => PartyWhereUniqueInputSchema), z.lazy(() => PartyWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => PartyWhereUniqueInputSchema), z.lazy(() => PartyWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => PartyUpdateWithWhereUniqueWithoutCreatorInputSchema), z.lazy(() => PartyUpdateWithWhereUniqueWithoutCreatorInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => PartyUpdateManyWithWhereWithoutCreatorInputSchema), z.lazy(() => PartyUpdateManyWithWhereWithoutCreatorInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => PartyScalarWhereInputSchema), z.lazy(() => PartyScalarWhereInputSchema).array() ]).optional(),
});

export default PartyUncheckedUpdateManyWithoutCreatorNestedInputSchema;
