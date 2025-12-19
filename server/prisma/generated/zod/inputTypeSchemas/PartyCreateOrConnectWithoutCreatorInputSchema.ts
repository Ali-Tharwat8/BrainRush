import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyWhereUniqueInputSchema } from './PartyWhereUniqueInputSchema';
import { PartyCreateWithoutCreatorInputSchema } from './PartyCreateWithoutCreatorInputSchema';
import { PartyUncheckedCreateWithoutCreatorInputSchema } from './PartyUncheckedCreateWithoutCreatorInputSchema';

export const PartyCreateOrConnectWithoutCreatorInputSchema: z.ZodType<Prisma.PartyCreateOrConnectWithoutCreatorInput> = z.strictObject({
  where: z.lazy(() => PartyWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => PartyCreateWithoutCreatorInputSchema), z.lazy(() => PartyUncheckedCreateWithoutCreatorInputSchema) ]),
});

export default PartyCreateOrConnectWithoutCreatorInputSchema;
