import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PrivateMessageWhereUniqueInputSchema } from './PrivateMessageWhereUniqueInputSchema';
import { PrivateMessageUpdateWithoutReceiverInputSchema } from './PrivateMessageUpdateWithoutReceiverInputSchema';
import { PrivateMessageUncheckedUpdateWithoutReceiverInputSchema } from './PrivateMessageUncheckedUpdateWithoutReceiverInputSchema';

export const PrivateMessageUpdateWithWhereUniqueWithoutReceiverInputSchema: z.ZodType<Prisma.PrivateMessageUpdateWithWhereUniqueWithoutReceiverInput> = z.strictObject({
  where: z.lazy(() => PrivateMessageWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => PrivateMessageUpdateWithoutReceiverInputSchema), z.lazy(() => PrivateMessageUncheckedUpdateWithoutReceiverInputSchema) ]),
});

export default PrivateMessageUpdateWithWhereUniqueWithoutReceiverInputSchema;
