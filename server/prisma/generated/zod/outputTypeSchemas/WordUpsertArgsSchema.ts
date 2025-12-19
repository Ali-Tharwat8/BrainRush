import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { WordIncludeSchema } from '../inputTypeSchemas/WordIncludeSchema'
import { WordWhereUniqueInputSchema } from '../inputTypeSchemas/WordWhereUniqueInputSchema'
import { WordCreateInputSchema } from '../inputTypeSchemas/WordCreateInputSchema'
import { WordUncheckedCreateInputSchema } from '../inputTypeSchemas/WordUncheckedCreateInputSchema'
import { WordUpdateInputSchema } from '../inputTypeSchemas/WordUpdateInputSchema'
import { WordUncheckedUpdateInputSchema } from '../inputTypeSchemas/WordUncheckedUpdateInputSchema'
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

export const WordUpsertArgsSchema: z.ZodType<Prisma.WordUpsertArgs> = z.object({
  select: WordSelectSchema.optional(),
  include: z.lazy(() => WordIncludeSchema).optional(),
  where: WordWhereUniqueInputSchema, 
  create: z.union([ WordCreateInputSchema, WordUncheckedCreateInputSchema ]),
  update: z.union([ WordUpdateInputSchema, WordUncheckedUpdateInputSchema ]),
}).strict();

export default WordUpsertArgsSchema;
