import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyWhereUniqueInputSchema } from './PartyWhereUniqueInputSchema';
import { PartyUpdateWithoutCreatorInputSchema } from './PartyUpdateWithoutCreatorInputSchema';
import { PartyUncheckedUpdateWithoutCreatorInputSchema } from './PartyUncheckedUpdateWithoutCreatorInputSchema';
import { PartyCreateWithoutCreatorInputSchema } from './PartyCreateWithoutCreatorInputSchema';
import { PartyUncheckedCreateWithoutCreatorInputSchema } from './PartyUncheckedCreateWithoutCreatorInputSchema';

export const PartyUpsertWithWhereUniqueWithoutCreatorInputSchema: z.ZodType<Prisma.PartyUpsertWithWhereUniqueWithoutCreatorInput> = z.strictObject({
  where: z.lazy(() => PartyWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => PartyUpdateWithoutCreatorInputSchema), z.lazy(() => PartyUncheckedUpdateWithoutCreatorInputSchema) ]),
  create: z.union([ z.lazy(() => PartyCreateWithoutCreatorInputSchema), z.lazy(() => PartyUncheckedCreateWithoutCreatorInputSchema) ]),
});

export default PartyUpsertWithWhereUniqueWithoutCreatorInputSchema;
