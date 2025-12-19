import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestWhereUniqueInputSchema } from './RequestWhereUniqueInputSchema';
import { RequestUpdateWithoutSenderInputSchema } from './RequestUpdateWithoutSenderInputSchema';
import { RequestUncheckedUpdateWithoutSenderInputSchema } from './RequestUncheckedUpdateWithoutSenderInputSchema';
import { RequestCreateWithoutSenderInputSchema } from './RequestCreateWithoutSenderInputSchema';
import { RequestUncheckedCreateWithoutSenderInputSchema } from './RequestUncheckedCreateWithoutSenderInputSchema';

export const RequestUpsertWithWhereUniqueWithoutSenderInputSchema: z.ZodType<Prisma.RequestUpsertWithWhereUniqueWithoutSenderInput> = z.strictObject({
  where: z.lazy(() => RequestWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => RequestUpdateWithoutSenderInputSchema), z.lazy(() => RequestUncheckedUpdateWithoutSenderInputSchema) ]),
  create: z.union([ z.lazy(() => RequestCreateWithoutSenderInputSchema), z.lazy(() => RequestUncheckedCreateWithoutSenderInputSchema) ]),
});

export default RequestUpsertWithWhereUniqueWithoutSenderInputSchema;
