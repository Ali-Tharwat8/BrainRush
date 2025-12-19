import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { WordWhereInputSchema } from './WordWhereInputSchema';

export const WordListRelationFilterSchema: z.ZodType<Prisma.WordListRelationFilter> = z.strictObject({
  every: z.lazy(() => WordWhereInputSchema).optional(),
  some: z.lazy(() => WordWhereInputSchema).optional(),
  none: z.lazy(() => WordWhereInputSchema).optional(),
});

export default WordListRelationFilterSchema;
