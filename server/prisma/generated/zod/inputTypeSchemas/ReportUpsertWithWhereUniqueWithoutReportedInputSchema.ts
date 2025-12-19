import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { ReportWhereUniqueInputSchema } from './ReportWhereUniqueInputSchema';
import { ReportUpdateWithoutReportedInputSchema } from './ReportUpdateWithoutReportedInputSchema';
import { ReportUncheckedUpdateWithoutReportedInputSchema } from './ReportUncheckedUpdateWithoutReportedInputSchema';
import { ReportCreateWithoutReportedInputSchema } from './ReportCreateWithoutReportedInputSchema';
import { ReportUncheckedCreateWithoutReportedInputSchema } from './ReportUncheckedCreateWithoutReportedInputSchema';

export const ReportUpsertWithWhereUniqueWithoutReportedInputSchema: z.ZodType<Prisma.ReportUpsertWithWhereUniqueWithoutReportedInput> = z.strictObject({
  where: z.lazy(() => ReportWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => ReportUpdateWithoutReportedInputSchema), z.lazy(() => ReportUncheckedUpdateWithoutReportedInputSchema) ]),
  create: z.union([ z.lazy(() => ReportCreateWithoutReportedInputSchema), z.lazy(() => ReportUncheckedCreateWithoutReportedInputSchema) ]),
});

export default ReportUpsertWithWhereUniqueWithoutReportedInputSchema;
