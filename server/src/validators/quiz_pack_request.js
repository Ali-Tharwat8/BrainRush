import { z } from 'zod';






const questionSchema = z.object({
  answer: z.string().min(1, "Answer is required"),
  text: z.string().optional().nullable()
 
  
}).refine(data => {
  const hasText = data.text && data.text.trim().length > 0;
  const hasImage = data.questionImageUrl && data.questionImageUrl.trim().length > 0;
  return hasText || hasImage;
}, {
  message: "Question must have either text OR an image."
});

export const createQuizPackSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional().nullable(),
  coverUrl: z.string().optional().nullable(),
  questions: z.array(questionSchema).min(1, "You must add at least one question")
}).strict();


export const respondToPackRequestSchema = z.object({
  requestId: z.string().uuid({ message: "Invalid Request ID" }),
  action: z.enum(['accept', 'reject'], { 
    errorMap: () => ({ message: "Action must be 'accept' or 'reject'" }) 
  })
}).strict();


export const requestSchema = z.object({
  quizPackId: z.string().uuid("Invalid Pack ID")
}).strict();