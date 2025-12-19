import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { ReportCreateWithoutReportedInputSchema } from './ReportCreateWithoutReportedInputSchema';
import { ReportUncheckedCreateWithoutReportedInputSchema } from './ReportUncheckedCreateWithoutReportedInputSchema';
import { ReportCreateOrConnectWithoutReportedInputSchema } from './ReportCreateOrConnectWithoutReportedInputSchema';
import { ReportUpsertWithWhereUniqueWithoutReportedInputSchema } from './ReportUpsertWithWhereUniqueWithoutReportedInputSchema';
import { ReportCreateManyReportedInputEnvelopeSchema } from './ReportCreateManyReportedInputEnvelopeSchema';
import { ReportWhereUniqueInputSchema } from './ReportWhereUniqueInputSchema';
import { ReportUpdateWithWhereUniqueWithoutReportedInputSchema } from './ReportUpdateWithWhereUniqueWithoutReportedInputSchema';
import { ReportUpdateManyWithWhereWithoutReportedInputSchema } from './ReportUpdateManyWithWhereWithoutReportedInputSchema';
import { ReportScalarWhereInputSchema } from './ReportScalarWhereInputSchema';

export const ReportUncheckedUpdateManyWithoutReportedNestedInputSchema: z.ZodType<Prisma.ReportUncheckedUpdateManyWithoutReportedNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ReportCreateWithoutReportedInputSchema), z.lazy(() => ReportCreateWithoutReportedInputSchema).array(), z.lazy(() => ReportUncheckedCreateWithoutReportedInputSchema), z.lazy(() => ReportUncheckedCreateWithoutReportedInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ReportCreateOrConnectWithoutReportedInputSchema), z.lazy(() => ReportCreateOrConnectWithoutReportedInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ReportUpsertWithWhereUniqueWithoutReportedInputSchema), z.lazy(() => ReportUpsertWithWhereUniqueWithoutReportedInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ReportCreateManyReportedInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => ReportWhereUniqueInputSchema), z.lazy(() => ReportWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ReportWhereUniqueInputSchema), z.lazy(() => ReportWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ReportWhereUniqueInputSchema), z.lazy(() => ReportWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ReportWhereUniqueInputSchema), z.lazy(() => ReportWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ReportUpdateWithWhereUniqueWithoutReportedInputSchema), z.lazy(() => ReportUpdateWithWhereUniqueWithoutReportedInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ReportUpdateManyWithWhereWithoutReportedInputSchema), z.lazy(() => ReportUpdateManyWithWhereWithoutReportedInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ReportScalarWhereInputSchema), z.lazy(() => ReportScalarWhereInputSchema).array() ]).optional(),
});

export default ReportUncheckedUpdateManyWithoutReportedNestedInputSchema;
