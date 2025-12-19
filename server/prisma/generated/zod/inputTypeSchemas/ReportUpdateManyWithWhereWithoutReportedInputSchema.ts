import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { ReportScalarWhereInputSchema } from './ReportScalarWhereInputSchema';
import { ReportUpdateManyMutationInputSchema } from './ReportUpdateManyMutationInputSchema';
import { ReportUncheckedUpdateManyWithoutReportedInputSchema } from './ReportUncheckedUpdateManyWithoutReportedInputSchema';

export const ReportUpdateManyWithWhereWithoutReportedInputSchema: z.ZodType<Prisma.ReportUpdateManyWithWhereWithoutReportedInput> = z.strictObject({
  where: z.lazy(() => ReportScalarWhereInputSchema),
  data: z.union([ z.lazy(() => ReportUpdateManyMutationInputSchema), z.lazy(() => ReportUncheckedUpdateManyWithoutReportedInputSchema) ]),
});

export default ReportUpdateManyWithWhereWithoutReportedInputSchema;
