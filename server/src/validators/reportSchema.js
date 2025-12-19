import { z } from 'zod';

export const createReportSchema = z.object({
  targetId: z.string().uuid({ message: "Invalid User ID format" }),
  content: z.string().min(1, "Report reason must be at least 1 characters long.")
}).strict();


export const resolveReportSchema = z.object({
  reportId: z.string().uuid({ message: "Invalid Report ID" }),
  action: z.enum(['accept', 'reject'], { 
    errorMap: () => ({ message: "Action must be 'accept' or 'reject'" }) 
  })
}).strict();