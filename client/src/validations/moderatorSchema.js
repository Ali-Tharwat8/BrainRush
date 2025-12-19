import { z } from "zod";

export const achievementFormSchema = z.object({
  name: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  gameType: z.enum(["HungMan", "Quiz"], {
    errorMap: () => ({ message: "Please select a valid category" }),
  }),

  score: z.coerce.number().min(1, "Score must be at least 1"),

  photoValidator: z.string().min(1, "You must upload an achievement icon."),
  

  imageUrl: z.string().optional(), 
});


export const createAccessorySchema = z.object({
  name: z.string().min(1, "Name is required"),
  
  price: z.coerce.number().int().min(0, "Price must be a positive number"),

  fontType: z.string().min(1, "Font Type is required"),
  
  fontColor: z.string()
    .regex(/^#([0-9A-F]{3}){1,2}$/i, "Must be a valid Hex Color (e.g. #FF0000)"),


  frameValidator: z.string().min(1, "Frame Image is required"),
  bgValidator: z.string().min(1, "Background Image is required"),

  framePhoto: z.string().optional(),
  backgroundPhoto: z.string().optional(),
});



 export const wordBankSchema = z.object({
  word: z.string()
    .min(3, { message: "Word must be at least 3 characters long." }) // > 2
    .regex(/^[A-Za-z]+$/, { message: "Invalid format. Letters only, no spaces." })
    .transform((val) => val.trim().toUpperCase()),
}).strict();





export const QuizCategories = [
 
  "Technology",
  "Science",
  "History",
  "Geography",
  "Sports",
  "Movies",
  "Music",
  "Gaming"
];

export const quizPackSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 chars"),
  description: z.string().min(10, "Description must be at least 10 chars"),
  // Category is now required
  category: z.enum(QuizCategories, {
    errorMap: () => ({ message: "Please select a valid category" })
  }),
  image: z.string().min(1, "Cover is required"),
  
  questionsList: z.array(z.object({
    text: z.string().min(1, "Question text required"),
    answer: z.string().min(1, "Answer required")
  })).min(1, "At least one question is required")
});