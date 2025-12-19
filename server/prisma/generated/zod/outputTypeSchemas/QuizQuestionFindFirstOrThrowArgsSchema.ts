import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizQuestionIncludeSchema } from '../inputTypeSchemas/QuizQuestionIncludeSchema'
import { QuizQuestionWhereInputSchema } from '../inputTypeSchemas/QuizQuestionWhereInputSchema'
import { QuizQuestionOrderByWithRelationInputSchema } from '../inputTypeSchemas/QuizQuestionOrderByWithRelationInputSchema'
import { QuizQuestionWhereUniqueInputSchema } from '../inputTypeSchemas/QuizQuestionWhereUniqueInputSchema'
import { QuizQuestionScalarFieldEnumSchema } from '../inputTypeSchemas/QuizQuestionScalarFieldEnumSchema'
import { QuizPackArgsSchema } from "../outputTypeSchemas/QuizPackArgsSchema"
// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const QuizQuestionSelectSchema: z.ZodType<Prisma.QuizQuestionSelect> = z.object({
  id: z.boolean().optional(),
  text: z.boolean().optional(),
  answer: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  packId: z.boolean().optional(),
  pack: z.union([z.boolean(),z.lazy(() => QuizPackArgsSchema)]).optional(),
}).strict()

export const QuizQuestionFindFirstOrThrowArgsSchema: z.ZodType<Prisma.QuizQuestionFindFirstOrThrowArgs> = z.object({
  select: QuizQuestionSelectSchema.optional(),
  include: z.lazy(() => QuizQuestionIncludeSchema).optional(),
  where: QuizQuestionWhereInputSchema.optional(), 
  orderBy: z.union([ QuizQuestionOrderByWithRelationInputSchema.array(), QuizQuestionOrderByWithRelationInputSchema ]).optional(),
  cursor: QuizQuestionWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ QuizQuestionScalarFieldEnumSchema, QuizQuestionScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export default QuizQuestionFindFirstOrThrowArgsSchema;
