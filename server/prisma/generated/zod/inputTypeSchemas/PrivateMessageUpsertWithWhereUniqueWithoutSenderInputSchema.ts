import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PrivateMessageWhereUniqueInputSchema } from './PrivateMessageWhereUniqueInputSchema';
import { PrivateMessageUpdateWithoutSenderInputSchema } from './PrivateMessageUpdateWithoutSenderInputSchema';
import { PrivateMessageUncheckedUpdateWithoutSenderInputSchema } from './PrivateMessageUncheckedUpdateWithoutSenderInputSchema';
import { PrivateMessageCreateWithoutSenderInputSchema } from './PrivateMessageCreateWithoutSenderInputSchema';
import { PrivateMessageUncheckedCreateWithoutSenderInputSchema } from './PrivateMessageUncheckedCreateWithoutSenderInputSchema';

export const PrivateMessageUpsertWithWhereUniqueWithoutSenderInputSchema: z.ZodType<Prisma.PrivateMessageUpsertWithWhereUniqueWithoutSenderInput> = z.strictObject({
  where: z.lazy(() => PrivateMessageWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => PrivateMessageUpdateWithoutSenderInputSchema), z.lazy(() => PrivateMessageUncheckedUpdateWithoutSenderInputSchema) ]),
  create: z.union([ z.lazy(() => PrivateMessageCreateWithoutSenderInputSchema), z.lazy(() => PrivateMessageUncheckedCreateWithoutSenderInputSchema) ]),
});

export default PrivateMessageUpsertWithWhereUniqueWithoutSenderInputSchema;
