import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestCreateWithoutSenderInputSchema } from './RequestCreateWithoutSenderInputSchema';
import { RequestUncheckedCreateWithoutSenderInputSchema } from './RequestUncheckedCreateWithoutSenderInputSchema';
import { RequestCreateOrConnectWithoutSenderInputSchema } from './RequestCreateOrConnectWithoutSenderInputSchema';
import { RequestCreateManySenderInputEnvelopeSchema } from './RequestCreateManySenderInputEnvelopeSchema';
import { RequestWhereUniqueInputSchema } from './RequestWhereUniqueInputSchema';

export const RequestUncheckedCreateNestedManyWithoutSenderInputSchema: z.ZodType<Prisma.RequestUncheckedCreateNestedManyWithoutSenderInput> = z.strictObject({
  create: z.union([ z.lazy(() => RequestCreateWithoutSenderInputSchema), z.lazy(() => RequestCreateWithoutSenderInputSchema).array(), z.lazy(() => RequestUncheckedCreateWithoutSenderInputSchema), z.lazy(() => RequestUncheckedCreateWithoutSenderInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => RequestCreateOrConnectWithoutSenderInputSchema), z.lazy(() => RequestCreateOrConnectWithoutSenderInputSchema).array() ]).optional(),
  createMany: z.lazy(() => RequestCreateManySenderInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => RequestWhereUniqueInputSchema), z.lazy(() => RequestWhereUniqueInputSchema).array() ]).optional(),
});

export default RequestUncheckedCreateNestedManyWithoutSenderInputSchema;
