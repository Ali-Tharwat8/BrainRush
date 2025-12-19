import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { UserProfileCreateManyInputSchema } from '../inputTypeSchemas/UserProfileCreateManyInputSchema'

export const UserProfileCreateManyAndReturnArgsSchema: z.ZodType<Prisma.UserProfileCreateManyAndReturnArgs> = z.object({
  data: z.union([ UserProfileCreateManyInputSchema, UserProfileCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export default UserProfileCreateManyAndReturnArgsSchema;
