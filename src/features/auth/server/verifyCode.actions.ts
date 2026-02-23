"use server";
import axios from "axios";
import { VerifyCodeRequest } from "../schemas/verify.schema";

interface VerifyCodeResponse {
  success: boolean;
  message?: string;
  errors?: Partial<Record<keyof VerifyCodeRequest, string>>;
}

export async function verifyCodeAction(values: VerifyCodeRequest): Promise<VerifyCodeResponse> {
  try {
    const response = await axios.post(
      "https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode",
      {
        email: values.email,
        resetCode: values.code,
      }
    );

    return {
      success: true,
      message: "Code verified successfully",
    };
  } catch (error: any) {
    return {
      success: false,
      errors: { code: error.response?.data?.message || "Something went wrong" },
    };
  }
}