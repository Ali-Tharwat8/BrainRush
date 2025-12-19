import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PrivateMessageScalarWhereInputSchema } from './PrivateMessageScalarWhereInputSchema';
import { PrivateMessageUpdateManyMutationInputSchema } from './PrivateMessageUpdateManyMutationInputSchema';
import { PrivateMessageUncheckedUpdateManyWithoutSenderInputSchema } from './PrivateMessageUncheckedUpdateManyWithoutSenderInputSchema';

export const PrivateMessageUpdateManyWithWhereWithoutSenderInputSchema: z.ZodType<Prisma.PrivateMessageUpdateManyWithWhereWithoutSenderInput> = z.strictObject({
  where: z.lazy(() => PrivateMessageScalarWhereInputSchema),
  data: z.union([ z.lazy(() => PrivateMessageUpdateManyMutationInputSchema), z.lazy(() => PrivateMessageUncheckedUpdateManyWithoutSenderInputSchema) ]),
});

export default PrivateMessageUpdateManyWithWhereWithoutSenderInputSchema;
