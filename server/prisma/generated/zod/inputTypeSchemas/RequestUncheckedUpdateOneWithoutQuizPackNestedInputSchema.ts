import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestCreateWithoutQuizPackInputSchema } from './RequestCreateWithoutQuizPackInputSchema';
import { RequestUncheckedCreateWithoutQuizPackInputSchema } from './RequestUncheckedCreateWithoutQuizPackInputSchema';
import { RequestCreateOrConnectWithoutQuizPackInputSchema } from './RequestCreateOrConnectWithoutQuizPackInputSchema';
import { RequestUpsertWithoutQuizPackInputSchema } from './RequestUpsertWithoutQuizPackInputSchema';
import { RequestWhereInputSchema } from './RequestWhereInputSchema';
import { RequestWhereUniqueInputSchema } from './RequestWhereUniqueInputSchema';
import { RequestUpdateToOneWithWhereWithoutQuizPackInputSchema } from './RequestUpdateToOneWithWhereWithoutQuizPackInputSchema';
import { RequestUpdateWithoutQuizPackInputSchema } from './RequestUpdateWithoutQuizPackInputSchema';
import { RequestUncheckedUpdateWithoutQuizPackInputSchema } from './RequestUncheckedUpdateWithoutQuizPackInputSchema';

export const RequestUncheckedUpdateOneWithoutQuizPackNestedInputSchema: z.ZodType<Prisma.RequestUncheckedUpdateOneWithoutQuizPackNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => RequestCreateWithoutQuizPackInputSchema), z.lazy(() => RequestUncheckedCreateWithoutQuizPackInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => RequestCreateOrConnectWithoutQuizPackInputSchema).optional(),
  upsert: z.lazy(() => RequestUpsertWithoutQuizPackInputSchema).optional(),
  disconnect: z.union([ z.boolean(),z.lazy(() => RequestWhereInputSchema) ]).optional(),
  delete: z.union([ z.boolean(),z.lazy(() => RequestWhereInputSchema) ]).optional(),
  connect: z.lazy(() => RequestWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => RequestUpdateToOneWithWhereWithoutQuizPackInputSchema), z.lazy(() => RequestUpdateWithoutQuizPackInputSchema), z.lazy(() => RequestUncheckedUpdateWithoutQuizPackInputSchema) ]).optional(),
});

export default RequestUncheckedUpdateOneWithoutQuizPackNestedInputSchema;
