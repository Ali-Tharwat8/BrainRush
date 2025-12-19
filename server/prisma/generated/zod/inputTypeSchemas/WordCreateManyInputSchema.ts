import type { Prisma } from '@prisma/client';

import { z } from 'zod';

export const WordCreateManyInputSchema: z.ZodType<Prisma.WordCreateManyInput> = z.strictObject({
  id: z.string().optional(),
  text: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  addedById: z.string().optional().nullable(),
});

export default WordCreateManyInputSchema;
