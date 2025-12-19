import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestScalarWhereInputSchema } from './RequestScalarWhereInputSchema';
import { RequestUpdateManyMutationInputSchema } from './RequestUpdateManyMutationInputSchema';
import { RequestUncheckedUpdateManyWithoutSenderInputSchema } from './RequestUncheckedUpdateManyWithoutSenderInputSchema';

export const RequestUpdateManyWithWhereWithoutSenderInputSchema: z.ZodType<Prisma.RequestUpdateManyWithWhereWithoutSenderInput> = z.strictObject({
  where: z.lazy(() => RequestScalarWhereInputSchema),
  data: z.union([ z.lazy(() => RequestUpdateManyMutationInputSchema), z.lazy(() => RequestUncheckedUpdateManyWithoutSenderInputSchema) ]),
});

export default RequestUpdateManyWithWhereWithoutSenderInputSchema;
