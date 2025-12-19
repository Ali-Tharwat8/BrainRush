import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"

export const WordIncludeSchema: z.ZodType<Prisma.WordInclude> = z.object({
  addedBy: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
}).strict();

export default WordIncludeSchema;
