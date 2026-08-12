import { z } from "zod";
export const loginSchema = z.object({ email: z.string().email("Enter a valid email"), password: z.string().min(8, "Minimum 8 characters") });
export const registerSchema = z.object({ name: z.string().min(2, "Enter your name"), email: z.string().email("Enter a valid email"), password: z.string().min(8, "Minimum 8 characters") });
