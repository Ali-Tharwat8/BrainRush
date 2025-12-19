import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyCreateWithoutQuizPackInputSchema } from './PartyCreateWithoutQuizPackInputSchema';
import { PartyUncheckedCreateWithoutQuizPackInputSchema } from './PartyUncheckedCreateWithoutQuizPackInputSchema';
import { PartyCreateOrConnectWithoutQuizPackInputSchema } from './PartyCreateOrConnectWithoutQuizPackInputSchema';
import { PartyCreateManyQuizPackInputEnvelopeSchema } from './PartyCreateManyQuizPackInputEnvelopeSchema';
import { PartyWhereUniqueInputSchema } from './PartyWhereUniqueInputSchema';

export const PartyUncheckedCreateNestedManyWithoutQuizPackInputSchema: z.ZodType<Prisma.PartyUncheckedCreateNestedManyWithoutQuizPackInput> = z.strictObject({
  create: z.union([ z.lazy(() => PartyCreateWithoutQuizPackInputSchema), z.lazy(() => PartyCreateWithoutQuizPackInputSchema).array(), z.lazy(() => PartyUncheckedCreateWithoutQuizPackInputSchema), z.lazy(() => PartyUncheckedCreateWithoutQuizPackInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => PartyCreateOrConnectWithoutQuizPackInputSchema), z.lazy(() => PartyCreateOrConnectWithoutQuizPackInputSchema).array() ]).optional(),
  createMany: z.lazy(() => PartyCreateManyQuizPackInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => PartyWhereUniqueInputSchema), z.lazy(() => PartyWhereUniqueInputSchema).array() ]).optional(),
});

export default PartyUncheckedCreateNestedManyWithoutQuizPackInputSchema;
