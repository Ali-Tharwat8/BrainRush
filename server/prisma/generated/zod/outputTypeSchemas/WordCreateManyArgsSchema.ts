import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { WordCreateManyInputSchema } from '../inputTypeSchemas/WordCreateManyInputSchema'

export const WordCreateManyArgsSchema: z.ZodType<Prisma.WordCreateManyArgs> = z.object({
  data: z.union([ WordCreateManyInputSchema, WordCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export default WordCreateManyArgsSchema;
