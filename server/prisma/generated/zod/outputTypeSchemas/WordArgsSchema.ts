import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { WordSelectSchema } from '../inputTypeSchemas/WordSelectSchema';
import { WordIncludeSchema } from '../inputTypeSchemas/WordIncludeSchema';

export const WordArgsSchema: z.ZodType<Prisma.WordDefaultArgs> = z.object({
  select: z.lazy(() => WordSelectSchema).optional(),
  include: z.lazy(() => WordIncludeSchema).optional(),
}).strict();

export default WordArgsSchema;
