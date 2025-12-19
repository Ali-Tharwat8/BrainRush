import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFilterSchema } from './StringFilterSchema';
import { EnumRequestStatusFilterSchema } from './EnumRequestStatusFilterSchema';
import { RequestStatusSchema } from './RequestStatusSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';

export const RequestScalarWhereInputSchema: z.ZodType<Prisma.RequestScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => RequestScalarWhereInputSchema), z.lazy(() => RequestScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => RequestScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => RequestScalarWhereInputSchema), z.lazy(() => RequestScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  status: z.union([ z.lazy(() => EnumRequestStatusFilterSchema), z.lazy(() => RequestStatusSchema) ]).optional(),
  creationDate: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  quizPackId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  senderId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
});

export default RequestScalarWhereInputSchema;
