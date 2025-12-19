import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestWhereUniqueInputSchema } from './RequestWhereUniqueInputSchema';
import { RequestUpdateWithoutSenderInputSchema } from './RequestUpdateWithoutSenderInputSchema';
import { RequestUncheckedUpdateWithoutSenderInputSchema } from './RequestUncheckedUpdateWithoutSenderInputSchema';

export const RequestUpdateWithWhereUniqueWithoutSenderInputSchema: z.ZodType<Prisma.RequestUpdateWithWhereUniqueWithoutSenderInput> = z.strictObject({
  where: z.lazy(() => RequestWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => RequestUpdateWithoutSenderInputSchema), z.lazy(() => RequestUncheckedUpdateWithoutSenderInputSchema) ]),
});

export default RequestUpdateWithWhereUniqueWithoutSenderInputSchema;
