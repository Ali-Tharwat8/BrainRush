import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { WordIncludeSchema } from '../inputTypeSchemas/WordIncludeSchema'
import { WordWhereInputSchema } from '../inputTypeSchemas/WordWhereInputSchema'
import { WordOrderByWithRelationInputSchema } from '../inputTypeSchemas/WordOrderByWithRelationInputSchema'
import { WordWhereUniqueInputSchema } from '../inputTypeSchemas/WordWhereUniqueInputSchema'
import { WordScalarFieldEnumSchema } from '../inputTypeSchemas/WordScalarFieldEnumSchema'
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

export const WordFindFirstOrThrowArgsSchema: z.ZodType<Prisma.WordFindFirstOrThrowArgs> = z.object({
  select: WordSelectSchema.optional(),
  include: z.lazy(() => WordIncludeSchema).optional(),
  where: WordWhereInputSchema.optional(), 
  orderBy: z.union([ WordOrderByWithRelationInputSchema.array(), WordOrderByWithRelationInputSchema ]).optional(),
  cursor: WordWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ WordScalarFieldEnumSchema, WordScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export default WordFindFirstOrThrowArgsSchema;
