import type { Prisma } from '@prisma/client';

import { z } from 'zod';

export const WordCreateWithoutAddedByInputSchema: z.ZodType<Prisma.WordCreateWithoutAddedByInput> = z.strictObject({
  id: z.string().optional(),
  text: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export default WordCreateWithoutAddedByInputSchema;
