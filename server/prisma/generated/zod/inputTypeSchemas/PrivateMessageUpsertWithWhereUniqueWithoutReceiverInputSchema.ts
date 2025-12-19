import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PrivateMessageWhereUniqueInputSchema } from './PrivateMessageWhereUniqueInputSchema';
import { PrivateMessageUpdateWithoutReceiverInputSchema } from './PrivateMessageUpdateWithoutReceiverInputSchema';
import { PrivateMessageUncheckedUpdateWithoutReceiverInputSchema } from './PrivateMessageUncheckedUpdateWithoutReceiverInputSchema';
import { PrivateMessageCreateWithoutReceiverInputSchema } from './PrivateMessageCreateWithoutReceiverInputSchema';
import { PrivateMessageUncheckedCreateWithoutReceiverInputSchema } from './PrivateMessageUncheckedCreateWithoutReceiverInputSchema';

export const PrivateMessageUpsertWithWhereUniqueWithoutReceiverInputSchema: z.ZodType<Prisma.PrivateMessageUpsertWithWhereUniqueWithoutReceiverInput> = z.strictObject({
  where: z.lazy(() => PrivateMessageWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => PrivateMessageUpdateWithoutReceiverInputSchema), z.lazy(() => PrivateMessageUncheckedUpdateWithoutReceiverInputSchema) ]),
  create: z.union([ z.lazy(() => PrivateMessageCreateWithoutReceiverInputSchema), z.lazy(() => PrivateMessageUncheckedCreateWithoutReceiverInputSchema) ]),
});

export default PrivateMessageUpsertWithWhereUniqueWithoutReceiverInputSchema;
