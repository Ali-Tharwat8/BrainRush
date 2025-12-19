import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PrivateMessageWhereInputSchema } from './PrivateMessageWhereInputSchema';

export const PrivateMessageListRelationFilterSchema: z.ZodType<Prisma.PrivateMessageListRelationFilter> = z.strictObject({
  every: z.lazy(() => PrivateMessageWhereInputSchema).optional(),
  some: z.lazy(() => PrivateMessageWhereInputSchema).optional(),
  none: z.lazy(() => PrivateMessageWhereInputSchema).optional(),
});

export default PrivateMessageListRelationFilterSchema;
