import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PrivateMessageWhereUniqueInputSchema } from './PrivateMessageWhereUniqueInputSchema';
import { PrivateMessageCreateWithoutReceiverInputSchema } from './PrivateMessageCreateWithoutReceiverInputSchema';
import { PrivateMessageUncheckedCreateWithoutReceiverInputSchema } from './PrivateMessageUncheckedCreateWithoutReceiverInputSchema';

export const PrivateMessageCreateOrConnectWithoutReceiverInputSchema: z.ZodType<Prisma.PrivateMessageCreateOrConnectWithoutReceiverInput> = z.strictObject({
  where: z.lazy(() => PrivateMessageWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => PrivateMessageCreateWithoutReceiverInputSchema), z.lazy(() => PrivateMessageUncheckedCreateWithoutReceiverInputSchema) ]),
});

export default PrivateMessageCreateOrConnectWithoutReceiverInputSchema;
