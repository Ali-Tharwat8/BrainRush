import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { WordIncludeSchema } from '../inputTypeSchemas/WordIncludeSchema'
import { WordUpdateInputSchema } from '../inputTypeSchemas/WordUpdateInputSchema'
import { WordUncheckedUpdateInputSchema } from '../inputTypeSchemas/WordUncheckedUpdateInputSchema'
import { WordWhereUniqueInputSchema } from '../inputTypeSchemas/WordWhereUniqueInputSchema'
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"
// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const WordSelectSchema: z.ZodType<Prisma.WordSelect> = z.object({
  id: z.boolean().optional(),
  text: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  addedById: z.boolean().optional(),
  addedBy: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
}).strict()

export const WordUpdateArgsSchema: z.ZodType<Prisma.WordUpdateArgs> = z.object({
  select: WordSelectSchema.optional(),
  include: z.lazy(() => WordIncludeSchema).optional(),
  data: z.union([ WordUpdateInputSchema, WordUncheckedUpdateInputSchema ]),
  where: WordWhereUniqueInputSchema, 
}).strict();

export default WordUpdateArgsSchema;
