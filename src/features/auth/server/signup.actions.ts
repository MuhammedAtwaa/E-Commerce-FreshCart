"use server";

import { SignupFormValues, signupSchema } from "../schemas/signup.schema";
import axios, { AxiosError, AxiosRequestConfig } from "axios";

export default async function signupAction(values: SignupFormValues) {
  // validation
  const validationResult = signupSchema.safeParse(values);
  if (!validationResult.success) {
    // TODO: get validation errors
    const errors: Record<string, string> = {}; // ^ {name: "name is required " , password : "password must be at lesst 8 characters"}

    if (validationResult.error) {
      validationResult.error.issues.forEach((issue) => {
        const field = issue.path[0] as string;
        const message = issue.message;
        if (!errors[field]) {
          errors[field] = message;
        }
      });
    }

    return {
      success: false,
      message: "validation errors",
      errors,
    };
  }

  const { terms, ...requesBody } = values;

  try {
    const options: AxiosRequestConfig = {
      url: "https://ecommerce.routemisr.com/api/v1/auth/signup",
      method: "POST",
      data: requesBody,
    };
    const { data } = await axios.request(options);
    if (data.message == "success") {
      return {
        success: true,
        message: "account created successfully",
        data,
      };
    }

    return {
      success: false,
      message: data.message || "something went wrong",
    };
  } catch (error) {
    if (error instanceof AxiosError) {
      const errorMessage = error.response?.data.message;
      if (errorMessage == "Incorrect email or password") {
        return {
          success: false,
          message: "wrong credentials",
          errors: {
            password: "incorrect email or password",
          },
        };
      }
    }
    return {
      success: false,
      message: "network or server error",
    };
  }
}
