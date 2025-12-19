import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PartyUpdateManyMutationInputSchema } from '../inputTypeSchemas/PartyUpdateManyMutationInputSchema'
import { PartyUncheckedUpdateManyInputSchema } from '../inputTypeSchemas/PartyUncheckedUpdateManyInputSchema'
import { PartyWhereInputSchema } from '../inputTypeSchemas/PartyWhereInputSchema'

export const PartyUpdateManyArgsSchema: z.ZodType<Prisma.PartyUpdateManyArgs> = z.object({
  data: z.union([ PartyUpdateManyMutationInputSchema, PartyUncheckedUpdateManyInputSchema ]),
  where: PartyWhereInputSchema.optional(), 
}).strict();

export default PartyUpdateManyArgsSchema;
