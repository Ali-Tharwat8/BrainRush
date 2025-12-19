import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PrivateMessageCreateWithoutSenderInputSchema } from './PrivateMessageCreateWithoutSenderInputSchema';
import { PrivateMessageUncheckedCreateWithoutSenderInputSchema } from './PrivateMessageUncheckedCreateWithoutSenderInputSchema';
import { PrivateMessageCreateOrConnectWithoutSenderInputSchema } from './PrivateMessageCreateOrConnectWithoutSenderInputSchema';
import { PrivateMessageCreateManySenderInputEnvelopeSchema } from './PrivateMessageCreateManySenderInputEnvelopeSchema';
import { PrivateMessageWhereUniqueInputSchema } from './PrivateMessageWhereUniqueInputSchema';

export const PrivateMessageUncheckedCreateNestedManyWithoutSenderInputSchema: z.ZodType<Prisma.PrivateMessageUncheckedCreateNestedManyWithoutSenderInput> = z.strictObject({
  create: z.union([ z.lazy(() => PrivateMessageCreateWithoutSenderInputSchema), z.lazy(() => PrivateMessageCreateWithoutSenderInputSchema).array(), z.lazy(() => PrivateMessageUncheckedCreateWithoutSenderInputSchema), z.lazy(() => PrivateMessageUncheckedCreateWithoutSenderInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => PrivateMessageCreateOrConnectWithoutSenderInputSchema), z.lazy(() => PrivateMessageCreateOrConnectWithoutSenderInputSchema).array() ]).optional(),
  createMany: z.lazy(() => PrivateMessageCreateManySenderInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => PrivateMessageWhereUniqueInputSchema), z.lazy(() => PrivateMessageWhereUniqueInputSchema).array() ]).optional(),
});

export default PrivateMessageUncheckedCreateNestedManyWithoutSenderInputSchema;
