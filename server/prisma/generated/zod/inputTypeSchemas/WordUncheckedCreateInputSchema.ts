import type { Prisma } from '@prisma/client';

import { z } from 'zod';

export const WordUncheckedCreateInputSchema: z.ZodType<Prisma.WordUncheckedCreateInput> = z.strictObject({
  id: z.string().optional(),
  text: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  addedById: z.string().optional().nullable(),
});

export default WordUncheckedCreateInputSchema;
