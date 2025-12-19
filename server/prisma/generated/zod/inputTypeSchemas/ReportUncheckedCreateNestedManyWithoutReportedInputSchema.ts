import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { ReportCreateWithoutReportedInputSchema } from './ReportCreateWithoutReportedInputSchema';
import { ReportUncheckedCreateWithoutReportedInputSchema } from './ReportUncheckedCreateWithoutReportedInputSchema';
import { ReportCreateOrConnectWithoutReportedInputSchema } from './ReportCreateOrConnectWithoutReportedInputSchema';
import { ReportCreateManyReportedInputEnvelopeSchema } from './ReportCreateManyReportedInputEnvelopeSchema';
import { ReportWhereUniqueInputSchema } from './ReportWhereUniqueInputSchema';

export const ReportUncheckedCreateNestedManyWithoutReportedInputSchema: z.ZodType<Prisma.ReportUncheckedCreateNestedManyWithoutReportedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ReportCreateWithoutReportedInputSchema), z.lazy(() => ReportCreateWithoutReportedInputSchema).array(), z.lazy(() => ReportUncheckedCreateWithoutReportedInputSchema), z.lazy(() => ReportUncheckedCreateWithoutReportedInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ReportCreateOrConnectWithoutReportedInputSchema), z.lazy(() => ReportCreateOrConnectWithoutReportedInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ReportCreateManyReportedInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => ReportWhereUniqueInputSchema), z.lazy(() => ReportWhereUniqueInputSchema).array() ]).optional(),
});

export default ReportUncheckedCreateNestedManyWithoutReportedInputSchema;
