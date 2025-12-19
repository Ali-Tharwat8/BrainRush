import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFilterSchema } from './StringFilterSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';

export const PrivateMessageScalarWhereInputSchema: z.ZodType<Prisma.PrivateMessageScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => PrivateMessageScalarWhereInputSchema), z.lazy(() => PrivateMessageScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => PrivateMessageScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => PrivateMessageScalarWhereInputSchema), z.lazy(() => PrivateMessageScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  content: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  creationDate: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  senderId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  receiverId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
});

export default PrivateMessageScalarWhereInputSchema;
