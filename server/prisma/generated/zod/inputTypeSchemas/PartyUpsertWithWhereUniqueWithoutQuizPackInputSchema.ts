import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyWhereUniqueInputSchema } from './PartyWhereUniqueInputSchema';
import { PartyUpdateWithoutQuizPackInputSchema } from './PartyUpdateWithoutQuizPackInputSchema';
import { PartyUncheckedUpdateWithoutQuizPackInputSchema } from './PartyUncheckedUpdateWithoutQuizPackInputSchema';
import { PartyCreateWithoutQuizPackInputSchema } from './PartyCreateWithoutQuizPackInputSchema';
import { PartyUncheckedCreateWithoutQuizPackInputSchema } from './PartyUncheckedCreateWithoutQuizPackInputSchema';

export const PartyUpsertWithWhereUniqueWithoutQuizPackInputSchema: z.ZodType<Prisma.PartyUpsertWithWhereUniqueWithoutQuizPackInput> = z.strictObject({
  where: z.lazy(() => PartyWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => PartyUpdateWithoutQuizPackInputSchema), z.lazy(() => PartyUncheckedUpdateWithoutQuizPackInputSchema) ]),
  create: z.union([ z.lazy(() => PartyCreateWithoutQuizPackInputSchema), z.lazy(() => PartyUncheckedCreateWithoutQuizPackInputSchema) ]),
});

export default PartyUpsertWithWhereUniqueWithoutQuizPackInputSchema;
