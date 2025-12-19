import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestCreateWithoutSenderInputSchema } from './RequestCreateWithoutSenderInputSchema';
import { RequestUncheckedCreateWithoutSenderInputSchema } from './RequestUncheckedCreateWithoutSenderInputSchema';
import { RequestCreateOrConnectWithoutSenderInputSchema } from './RequestCreateOrConnectWithoutSenderInputSchema';
import { RequestUpsertWithWhereUniqueWithoutSenderInputSchema } from './RequestUpsertWithWhereUniqueWithoutSenderInputSchema';
import { RequestCreateManySenderInputEnvelopeSchema } from './RequestCreateManySenderInputEnvelopeSchema';
import { RequestWhereUniqueInputSchema } from './RequestWhereUniqueInputSchema';
import { RequestUpdateWithWhereUniqueWithoutSenderInputSchema } from './RequestUpdateWithWhereUniqueWithoutSenderInputSchema';
import { RequestUpdateManyWithWhereWithoutSenderInputSchema } from './RequestUpdateManyWithWhereWithoutSenderInputSchema';
import { RequestScalarWhereInputSchema } from './RequestScalarWhereInputSchema';

export const RequestUncheckedUpdateManyWithoutSenderNestedInputSchema: z.ZodType<Prisma.RequestUncheckedUpdateManyWithoutSenderNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => RequestCreateWithoutSenderInputSchema), z.lazy(() => RequestCreateWithoutSenderInputSchema).array(), z.lazy(() => RequestUncheckedCreateWithoutSenderInputSchema), z.lazy(() => RequestUncheckedCreateWithoutSenderInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => RequestCreateOrConnectWithoutSenderInputSchema), z.lazy(() => RequestCreateOrConnectWithoutSenderInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => RequestUpsertWithWhereUniqueWithoutSenderInputSchema), z.lazy(() => RequestUpsertWithWhereUniqueWithoutSenderInputSchema).array() ]).optional(),
  createMany: z.lazy(() => RequestCreateManySenderInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => RequestWhereUniqueInputSchema), z.lazy(() => RequestWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => RequestWhereUniqueInputSchema), z.lazy(() => RequestWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => RequestWhereUniqueInputSchema), z.lazy(() => RequestWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => RequestWhereUniqueInputSchema), z.lazy(() => RequestWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => RequestUpdateWithWhereUniqueWithoutSenderInputSchema), z.lazy(() => RequestUpdateWithWhereUniqueWithoutSenderInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => RequestUpdateManyWithWhereWithoutSenderInputSchema), z.lazy(() => RequestUpdateManyWithWhereWithoutSenderInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => RequestScalarWhereInputSchema), z.lazy(() => RequestScalarWhereInputSchema).array() ]).optional(),
});

export default RequestUncheckedUpdateManyWithoutSenderNestedInputSchema;
