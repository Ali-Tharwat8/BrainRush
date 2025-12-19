import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PrivateMessageCreateWithoutSenderInputSchema } from './PrivateMessageCreateWithoutSenderInputSchema';
import { PrivateMessageUncheckedCreateWithoutSenderInputSchema } from './PrivateMessageUncheckedCreateWithoutSenderInputSchema';
import { PrivateMessageCreateOrConnectWithoutSenderInputSchema } from './PrivateMessageCreateOrConnectWithoutSenderInputSchema';
import { PrivateMessageUpsertWithWhereUniqueWithoutSenderInputSchema } from './PrivateMessageUpsertWithWhereUniqueWithoutSenderInputSchema';
import { PrivateMessageCreateManySenderInputEnvelopeSchema } from './PrivateMessageCreateManySenderInputEnvelopeSchema';
import { PrivateMessageWhereUniqueInputSchema } from './PrivateMessageWhereUniqueInputSchema';
import { PrivateMessageUpdateWithWhereUniqueWithoutSenderInputSchema } from './PrivateMessageUpdateWithWhereUniqueWithoutSenderInputSchema';
import { PrivateMessageUpdateManyWithWhereWithoutSenderInputSchema } from './PrivateMessageUpdateManyWithWhereWithoutSenderInputSchema';
import { PrivateMessageScalarWhereInputSchema } from './PrivateMessageScalarWhereInputSchema';

export const PrivateMessageUncheckedUpdateManyWithoutSenderNestedInputSchema: z.ZodType<Prisma.PrivateMessageUncheckedUpdateManyWithoutSenderNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => PrivateMessageCreateWithoutSenderInputSchema), z.lazy(() => PrivateMessageCreateWithoutSenderInputSchema).array(), z.lazy(() => PrivateMessageUncheckedCreateWithoutSenderInputSchema), z.lazy(() => PrivateMessageUncheckedCreateWithoutSenderInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => PrivateMessageCreateOrConnectWithoutSenderInputSchema), z.lazy(() => PrivateMessageCreateOrConnectWithoutSenderInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => PrivateMessageUpsertWithWhereUniqueWithoutSenderInputSchema), z.lazy(() => PrivateMessageUpsertWithWhereUniqueWithoutSenderInputSchema).array() ]).optional(),
  createMany: z.lazy(() => PrivateMessageCreateManySenderInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => PrivateMessageWhereUniqueInputSchema), z.lazy(() => PrivateMessageWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => PrivateMessageWhereUniqueInputSchema), z.lazy(() => PrivateMessageWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => PrivateMessageWhereUniqueInputSchema), z.lazy(() => PrivateMessageWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => PrivateMessageWhereUniqueInputSchema), z.lazy(() => PrivateMessageWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => PrivateMessageUpdateWithWhereUniqueWithoutSenderInputSchema), z.lazy(() => PrivateMessageUpdateWithWhereUniqueWithoutSenderInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => PrivateMessageUpdateManyWithWhereWithoutSenderInputSchema), z.lazy(() => PrivateMessageUpdateManyWithWhereWithoutSenderInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => PrivateMessageScalarWhereInputSchema), z.lazy(() => PrivateMessageScalarWhereInputSchema).array() ]).optional(),
});

export default PrivateMessageUncheckedUpdateManyWithoutSenderNestedInputSchema;
