import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PrivateMessageWhereUniqueInputSchema } from './PrivateMessageWhereUniqueInputSchema';
import { PrivateMessageCreateWithoutSenderInputSchema } from './PrivateMessageCreateWithoutSenderInputSchema';
import { PrivateMessageUncheckedCreateWithoutSenderInputSchema } from './PrivateMessageUncheckedCreateWithoutSenderInputSchema';

export const PrivateMessageCreateOrConnectWithoutSenderInputSchema: z.ZodType<Prisma.PrivateMessageCreateOrConnectWithoutSenderInput> = z.strictObject({
  where: z.lazy(() => PrivateMessageWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => PrivateMessageCreateWithoutSenderInputSchema), z.lazy(() => PrivateMessageUncheckedCreateWithoutSenderInputSchema) ]),
});

export default PrivateMessageCreateOrConnectWithoutSenderInputSchema;
