import { z } from 'zod';

export const RequestStatusSchema = z.enum(['accepted','rejected','pending']);

export type RequestStatusType = `${z.infer<typeof RequestStatusSchema>}`

export default RequestStatusSchema;
