import { z } from 'zod';

export const PublishStatusSchema = z.enum(['public','private','official']);

export type PublishStatusType = `${z.infer<typeof PublishStatusSchema>}`

export default PublishStatusSchema;
