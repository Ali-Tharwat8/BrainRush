import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyCreateWithoutCreatorInputSchema } from './PartyCreateWithoutCreatorInputSchema';
import { PartyUncheckedCreateWithoutCreatorInputSchema } from './PartyUncheckedCreateWithoutCreatorInputSchema';
import { PartyCreateOrConnectWithoutCreatorInputSchema } from './PartyCreateOrConnectWithoutCreatorInputSchema';
import { PartyCreateManyCreatorInputEnvelopeSchema } from './PartyCreateManyCreatorInputEnvelopeSchema';
import { PartyWhereUniqueInputSchema } from './PartyWhereUniqueInputSchema';

export const PartyUncheckedCreateNestedManyWithoutCreatorInputSchema: z.ZodType<Prisma.PartyUncheckedCreateNestedManyWithoutCreatorInput> = z.strictObject({
  create: z.union([ z.lazy(() => PartyCreateWithoutCreatorInputSchema), z.lazy(() => PartyCreateWithoutCreatorInputSchema).array(), z.lazy(() => PartyUncheckedCreateWithoutCreatorInputSchema), z.lazy(() => PartyUncheckedCreateWithoutCreatorInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => PartyCreateOrConnectWithoutCreatorInputSchema), z.lazy(() => PartyCreateOrConnectWithoutCreatorInputSchema).array() ]).optional(),
  createMany: z.lazy(() => PartyCreateManyCreatorInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => PartyWhereUniqueInputSchema), z.lazy(() => PartyWhereUniqueInputSchema).array() ]).optional(),
});

export default PartyUncheckedCreateNestedManyWithoutCreatorInputSchema;
