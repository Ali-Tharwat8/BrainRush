import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestWhereInputSchema } from './RequestWhereInputSchema';
import { RequestUpdateWithoutQuizPackInputSchema } from './RequestUpdateWithoutQuizPackInputSchema';
import { RequestUncheckedUpdateWithoutQuizPackInputSchema } from './RequestUncheckedUpdateWithoutQuizPackInputSchema';

export const RequestUpdateToOneWithWhereWithoutQuizPackInputSchema: z.ZodType<Prisma.RequestUpdateToOneWithWhereWithoutQuizPackInput> = z.strictObject({
  where: z.lazy(() => RequestWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => RequestUpdateWithoutQuizPackInputSchema), z.lazy(() => RequestUncheckedUpdateWithoutQuizPackInputSchema) ]),
});

export default RequestUpdateToOneWithWhereWithoutQuizPackInputSchema;
