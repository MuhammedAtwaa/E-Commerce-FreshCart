import { z } from "zod";

export const verifyCodeSchema = z.object({
  code: z.string().min(6, "Code must be 6 digits"),
});

export type VerifyCodeValues = z.infer<typeof verifyCodeSchema>;

export type VerifyCodeRequest = VerifyCodeValues & { email: string };