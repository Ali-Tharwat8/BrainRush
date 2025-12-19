import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateNestedOneWithoutAddedWordsInputSchema } from './UserCreateNestedOneWithoutAddedWordsInputSchema';

export const WordCreateInputSchema: z.ZodType<Prisma.WordCreateInput> = z.strictObject({
  id: z.string().optional(),
  text: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  addedBy: z.lazy(() => UserCreateNestedOneWithoutAddedWordsInputSchema).optional(),
});

export default WordCreateInputSchema;
