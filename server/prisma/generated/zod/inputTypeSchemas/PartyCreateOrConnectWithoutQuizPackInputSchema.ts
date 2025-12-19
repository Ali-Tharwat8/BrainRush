import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyWhereUniqueInputSchema } from './PartyWhereUniqueInputSchema';
import { PartyCreateWithoutQuizPackInputSchema } from './PartyCreateWithoutQuizPackInputSchema';
import { PartyUncheckedCreateWithoutQuizPackInputSchema } from './PartyUncheckedCreateWithoutQuizPackInputSchema';

export const PartyCreateOrConnectWithoutQuizPackInputSchema: z.ZodType<Prisma.PartyCreateOrConnectWithoutQuizPackInput> = z.strictObject({
  where: z.lazy(() => PartyWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => PartyCreateWithoutQuizPackInputSchema), z.lazy(() => PartyUncheckedCreateWithoutQuizPackInputSchema) ]),
});

export default PartyCreateOrConnectWithoutQuizPackInputSchema;
