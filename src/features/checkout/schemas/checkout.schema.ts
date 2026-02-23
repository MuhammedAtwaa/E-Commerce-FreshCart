import { z } from "zod";

export const shippingAddressSchema = z.object({
  details: z
    .string()
    .nonempty('details is required')
    .min(10, "Address must be at least 10 characters long")
    .max(200, "Address must be at most 200 characters long"),
  phone: z
    .string()
    .nonempty('citphone is required')
    .regex(/^(\+?2)?01[0125][0-9]{8}$/, "Invalid Egyptian phone number"),
  city: z
    .string()
    .nonempty('city is required')
    .min(2, "City must be at least 2 characters long")
    .max(50, "City must be at most 50 characters long"),
});

export type shippingAddressValues = z.infer<typeof shippingAddressSchema>