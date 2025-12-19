import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PrivateMessageCreateWithoutReceiverInputSchema } from './PrivateMessageCreateWithoutReceiverInputSchema';
import { PrivateMessageUncheckedCreateWithoutReceiverInputSchema } from './PrivateMessageUncheckedCreateWithoutReceiverInputSchema';
import { PrivateMessageCreateOrConnectWithoutReceiverInputSchema } from './PrivateMessageCreateOrConnectWithoutReceiverInputSchema';
import { PrivateMessageCreateManyReceiverInputEnvelopeSchema } from './PrivateMessageCreateManyReceiverInputEnvelopeSchema';
import { PrivateMessageWhereUniqueInputSchema } from './PrivateMessageWhereUniqueInputSchema';

export const PrivateMessageUncheckedCreateNestedManyWithoutReceiverInputSchema: z.ZodType<Prisma.PrivateMessageUncheckedCreateNestedManyWithoutReceiverInput> = z.strictObject({
  create: z.union([ z.lazy(() => PrivateMessageCreateWithoutReceiverInputSchema), z.lazy(() => PrivateMessageCreateWithoutReceiverInputSchema).array(), z.lazy(() => PrivateMessageUncheckedCreateWithoutReceiverInputSchema), z.lazy(() => PrivateMessageUncheckedCreateWithoutReceiverInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => PrivateMessageCreateOrConnectWithoutReceiverInputSchema), z.lazy(() => PrivateMessageCreateOrConnectWithoutReceiverInputSchema).array() ]).optional(),
  createMany: z.lazy(() => PrivateMessageCreateManyReceiverInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => PrivateMessageWhereUniqueInputSchema), z.lazy(() => PrivateMessageWhereUniqueInputSchema).array() ]).optional(),
});

export default PrivateMessageUncheckedCreateNestedManyWithoutReceiverInputSchema;
