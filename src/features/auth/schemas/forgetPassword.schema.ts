import { z } from "zod";

export const forgetPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email"),
});

export type ForgetPasswordValues = z.infer<typeof forgetPasswordSchema>;