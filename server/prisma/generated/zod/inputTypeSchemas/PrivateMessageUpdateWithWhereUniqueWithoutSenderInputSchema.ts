import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PrivateMessageWhereUniqueInputSchema } from './PrivateMessageWhereUniqueInputSchema';
import { PrivateMessageUpdateWithoutSenderInputSchema } from './PrivateMessageUpdateWithoutSenderInputSchema';
import { PrivateMessageUncheckedUpdateWithoutSenderInputSchema } from './PrivateMessageUncheckedUpdateWithoutSenderInputSchema';

export const PrivateMessageUpdateWithWhereUniqueWithoutSenderInputSchema: z.ZodType<Prisma.PrivateMessageUpdateWithWhereUniqueWithoutSenderInput> = z.strictObject({
  where: z.lazy(() => PrivateMessageWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => PrivateMessageUpdateWithoutSenderInputSchema), z.lazy(() => PrivateMessageUncheckedUpdateWithoutSenderInputSchema) ]),
});

export default PrivateMessageUpdateWithWhereUniqueWithoutSenderInputSchema;
