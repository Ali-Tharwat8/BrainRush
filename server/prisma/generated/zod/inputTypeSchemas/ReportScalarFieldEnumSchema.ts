import { z } from 'zod';

export const ReportScalarFieldEnumSchema = z.enum(['id','status','content','creationDate','reportedId','reporterId']);

export default ReportScalarFieldEnumSchema;
