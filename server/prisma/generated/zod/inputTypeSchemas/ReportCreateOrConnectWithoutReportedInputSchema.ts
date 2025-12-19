import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { ReportWhereUniqueInputSchema } from './ReportWhereUniqueInputSchema';
import { ReportCreateWithoutReportedInputSchema } from './ReportCreateWithoutReportedInputSchema';
import { ReportUncheckedCreateWithoutReportedInputSchema } from './ReportUncheckedCreateWithoutReportedInputSchema';

export const ReportCreateOrConnectWithoutReportedInputSchema: z.ZodType<Prisma.ReportCreateOrConnectWithoutReportedInput> = z.strictObject({
  where: z.lazy(() => ReportWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ReportCreateWithoutReportedInputSchema), z.lazy(() => ReportUncheckedCreateWithoutReportedInputSchema) ]),
});

export default ReportCreateOrConnectWithoutReportedInputSchema;
