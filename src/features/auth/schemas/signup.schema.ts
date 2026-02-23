import { z } from "zod";

export const signupSchema = z.object({
  name: z
    .string()
    .nonempty('name is required')
    .min(3, "name can not be less than 3 characters")
    .max(25, "name can not be less than 25 characters"),

  email: z.string().nonempty('email is required').pipe(z.email("Invalid email address")),

  password: z
    .string()
    .nonempty('password is required')
    .min(8, "password must be at less 8 characters long")
    .regex(/[A-Z]/, "password must contain at least one uppercase letter")
    .regex(/[a-z]/, "password must contain at least one lowecase letter")
    .regex(/[0-9]/, "password must contain at least one number")
    .regex(
      /[!@#$%^&*(),.?*:{}|<>]/,
      "password must contain at least one characters",
    ),

  rePassword: z.string().nonempty('confirm password is required'),

    phone: z
  .string()
  .nonempty('phone is required')
  .regex(
    /^(\+2)?01[0125][0-9]{8}$/,
    "only Egyptian phone numbers are allowed",
  ),


  terms: z.boolean().refine((value) => value == true, {
    error: "you must the terms and conditions",
  }),
}).refine((data)=>data.password == data.rePassword, {
  path: ['rePassword'],
    error: "password and confirm password must match"
})

export type SignupFormValues = z.infer<typeof signupSchema>