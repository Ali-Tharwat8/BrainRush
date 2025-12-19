import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PartyWhereInputSchema } from '../inputTypeSchemas/PartyWhereInputSchema'

export const PartyDeleteManyArgsSchema: z.ZodType<Prisma.PartyDeleteManyArgs> = z.object({
  where: PartyWhereInputSchema.optional(), 
}).strict();

export default PartyDeleteManyArgsSchema;
