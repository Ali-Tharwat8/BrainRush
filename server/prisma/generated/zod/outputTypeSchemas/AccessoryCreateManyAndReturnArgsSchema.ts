import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { AccessoryCreateManyInputSchema } from '../inputTypeSchemas/AccessoryCreateManyInputSchema'

export const AccessoryCreateManyAndReturnArgsSchema: z.ZodType<Prisma.AccessoryCreateManyAndReturnArgs> = z.object({
  data: z.union([ AccessoryCreateManyInputSchema, AccessoryCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export default AccessoryCreateManyAndReturnArgsSchema;
