import { z } from 'zod';
import { RequestStatusSchema } from '../inputTypeSchemas/RequestStatusSchema'

/////////////////////////////////////////
// REQUEST SCHEMA
/////////////////////////////////////////

export const RequestSchema = z.object({
  status: RequestStatusSchema,
  id: z.string(),
  creationDate: z.coerce.date(),
  quizPackId: z.string(),
  senderId: z.string(),
})

export type Request = z.infer<typeof RequestSchema>

export default RequestSchema;
