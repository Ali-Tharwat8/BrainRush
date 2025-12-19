import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { ReportWhereUniqueInputSchema } from './ReportWhereUniqueInputSchema';
import { ReportUpdateWithoutReportedInputSchema } from './ReportUpdateWithoutReportedInputSchema';
import { ReportUncheckedUpdateWithoutReportedInputSchema } from './ReportUncheckedUpdateWithoutReportedInputSchema';

export const ReportUpdateWithWhereUniqueWithoutReportedInputSchema: z.ZodType<Prisma.ReportUpdateWithWhereUniqueWithoutReportedInput> = z.strictObject({
  where: z.lazy(() => ReportWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => ReportUpdateWithoutReportedInputSchema), z.lazy(() => ReportUncheckedUpdateWithoutReportedInputSchema) ]),
});

export default ReportUpdateWithWhereUniqueWithoutReportedInputSchema;
