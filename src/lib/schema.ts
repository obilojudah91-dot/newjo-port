import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name"),
  email: z.string().trim().email("Enter a valid email address"),
  budget: z.string().optional(),
  message: z.string().trim().min(20, "Tell me a bit more \u2014 20 characters minimum"),
});

export type ContactValues = z.infer<typeof contactSchema>;
