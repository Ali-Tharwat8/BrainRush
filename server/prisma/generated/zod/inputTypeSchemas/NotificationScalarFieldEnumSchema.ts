import { z } from 'zod';

export const NotificationScalarFieldEnumSchema = z.enum(['id','type','status','content','createdAt','targetId','causerId','partyRoomCode','reportId','requestId']);

export default NotificationScalarFieldEnumSchema;
