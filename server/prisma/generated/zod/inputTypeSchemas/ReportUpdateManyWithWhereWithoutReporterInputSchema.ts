import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { ReportScalarWhereInputSchema } from './ReportScalarWhereInputSchema';
import { ReportUpdateManyMutationInputSchema } from './ReportUpdateManyMutationInputSchema';
import { ReportUncheckedUpdateManyWithoutReporterInputSchema } from './ReportUncheckedUpdateManyWithoutReporterInputSchema';

export const ReportUpdateManyWithWhereWithoutReporterInputSchema: z.ZodType<Prisma.ReportUpdateManyWithWhereWithoutReporterInput> = z.strictObject({
  where: z.lazy(() => ReportScalarWhereInputSchema),
  data: z.union([ z.lazy(() => ReportUpdateManyMutationInputSchema), z.lazy(() => ReportUncheckedUpdateManyWithoutReporterInputSchema) ]),
});

export default ReportUpdateManyWithWhereWithoutReporterInputSchema;
