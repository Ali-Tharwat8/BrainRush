import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PrivateMessageScalarWhereInputSchema } from './PrivateMessageScalarWhereInputSchema';
import { PrivateMessageUpdateManyMutationInputSchema } from './PrivateMessageUpdateManyMutationInputSchema';
import { PrivateMessageUncheckedUpdateManyWithoutReceiverInputSchema } from './PrivateMessageUncheckedUpdateManyWithoutReceiverInputSchema';

export const PrivateMessageUpdateManyWithWhereWithoutReceiverInputSchema: z.ZodType<Prisma.PrivateMessageUpdateManyWithWhereWithoutReceiverInput> = z.strictObject({
  where: z.lazy(() => PrivateMessageScalarWhereInputSchema),
  data: z.union([ z.lazy(() => PrivateMessageUpdateManyMutationInputSchema), z.lazy(() => PrivateMessageUncheckedUpdateManyWithoutReceiverInputSchema) ]),
});

export default PrivateMessageUpdateManyWithWhereWithoutReceiverInputSchema;
