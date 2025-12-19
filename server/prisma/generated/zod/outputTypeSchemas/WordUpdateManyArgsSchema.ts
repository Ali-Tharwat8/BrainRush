import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { WordUpdateManyMutationInputSchema } from '../inputTypeSchemas/WordUpdateManyMutationInputSchema'
import { WordUncheckedUpdateManyInputSchema } from '../inputTypeSchemas/WordUncheckedUpdateManyInputSchema'
import { WordWhereInputSchema } from '../inputTypeSchemas/WordWhereInputSchema'

export const WordUpdateManyArgsSchema: z.ZodType<Prisma.WordUpdateManyArgs> = z.object({
  data: z.union([ WordUpdateManyMutationInputSchema, WordUncheckedUpdateManyInputSchema ]),
  where: WordWhereInputSchema.optional(), 
}).strict();

export default WordUpdateManyArgsSchema;
