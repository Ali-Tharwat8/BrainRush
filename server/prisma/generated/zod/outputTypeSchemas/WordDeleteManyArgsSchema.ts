import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { WordWhereInputSchema } from '../inputTypeSchemas/WordWhereInputSchema'

export const WordDeleteManyArgsSchema: z.ZodType<Prisma.WordDeleteManyArgs> = z.object({
  where: WordWhereInputSchema.optional(), 
}).strict();

export default WordDeleteManyArgsSchema;
