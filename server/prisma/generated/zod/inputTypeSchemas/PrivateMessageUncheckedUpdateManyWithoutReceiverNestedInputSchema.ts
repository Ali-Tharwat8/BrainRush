import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PrivateMessageCreateWithoutReceiverInputSchema } from './PrivateMessageCreateWithoutReceiverInputSchema';
import { PrivateMessageUncheckedCreateWithoutReceiverInputSchema } from './PrivateMessageUncheckedCreateWithoutReceiverInputSchema';
import { PrivateMessageCreateOrConnectWithoutReceiverInputSchema } from './PrivateMessageCreateOrConnectWithoutReceiverInputSchema';
import { PrivateMessageUpsertWithWhereUniqueWithoutReceiverInputSchema } from './PrivateMessageUpsertWithWhereUniqueWithoutReceiverInputSchema';
import { PrivateMessageCreateManyReceiverInputEnvelopeSchema } from './PrivateMessageCreateManyReceiverInputEnvelopeSchema';
import { PrivateMessageWhereUniqueInputSchema } from './PrivateMessageWhereUniqueInputSchema';
import { PrivateMessageUpdateWithWhereUniqueWithoutReceiverInputSchema } from './PrivateMessageUpdateWithWhereUniqueWithoutReceiverInputSchema';
import { PrivateMessageUpdateManyWithWhereWithoutReceiverInputSchema } from './PrivateMessageUpdateManyWithWhereWithoutReceiverInputSchema';
import { PrivateMessageScalarWhereInputSchema } from './PrivateMessageScalarWhereInputSchema';

export const PrivateMessageUncheckedUpdateManyWithoutReceiverNestedInputSchema: z.ZodType<Prisma.PrivateMessageUncheckedUpdateManyWithoutReceiverNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => PrivateMessageCreateWithoutReceiverInputSchema), z.lazy(() => PrivateMessageCreateWithoutReceiverInputSchema).array(), z.lazy(() => PrivateMessageUncheckedCreateWithoutReceiverInputSchema), z.lazy(() => PrivateMessageUncheckedCreateWithoutReceiverInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => PrivateMessageCreateOrConnectWithoutReceiverInputSchema), z.lazy(() => PrivateMessageCreateOrConnectWithoutReceiverInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => PrivateMessageUpsertWithWhereUniqueWithoutReceiverInputSchema), z.lazy(() => PrivateMessageUpsertWithWhereUniqueWithoutReceiverInputSchema).array() ]).optional(),
  createMany: z.lazy(() => PrivateMessageCreateManyReceiverInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => PrivateMessageWhereUniqueInputSchema), z.lazy(() => PrivateMessageWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => PrivateMessageWhereUniqueInputSchema), z.lazy(() => PrivateMessageWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => PrivateMessageWhereUniqueInputSchema), z.lazy(() => PrivateMessageWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => PrivateMessageWhereUniqueInputSchema), z.lazy(() => PrivateMessageWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => PrivateMessageUpdateWithWhereUniqueWithoutReceiverInputSchema), z.lazy(() => PrivateMessageUpdateWithWhereUniqueWithoutReceiverInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => PrivateMessageUpdateManyWithWhereWithoutReceiverInputSchema), z.lazy(() => PrivateMessageUpdateManyWithWhereWithoutReceiverInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => PrivateMessageScalarWhereInputSchema), z.lazy(() => PrivateMessageScalarWhereInputSchema).array() ]).optional(),
});

export default PrivateMessageUncheckedUpdateManyWithoutReceiverNestedInputSchema;
