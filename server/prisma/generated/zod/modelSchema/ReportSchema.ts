import { z } from 'zod';
import { RequestStatusSchema } from '../inputTypeSchemas/RequestStatusSchema'

/////////////////////////////////////////
// REPORT SCHEMA
/////////////////////////////////////////

export const ReportSchema = z.object({
  status: RequestStatusSchema,
  id: z.string(),
  content: z.string(),
  creationDate: z.coerce.date(),
  reportedId: z.string(),
  reporterId: z.string().nullable(),
})

export type Report = z.infer<typeof ReportSchema>

export default ReportSchema;
