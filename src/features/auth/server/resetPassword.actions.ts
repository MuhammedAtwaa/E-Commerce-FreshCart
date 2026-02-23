"use server";
import axios from "axios";
import { ResetPasswordFormValues } from "../schemas/resetPassword.schema";

interface ResetPasswordResponse {
  success: boolean;
  message?: string;
  data?: any;
  errors?: Partial<Record<keyof ResetPasswordFormValues, string>>;
}

export async function resetPasswordAction(
  values: ResetPasswordFormValues & { email: string; code: string },
): Promise<ResetPasswordResponse> {
  try {
    const response = await axios.put(
      "https://ecommerce.routemisr.com/api/v1/auth/resetPassword",
      {
        email: values.email,
        newPassword: values.newPassword,
        resetCode: values.code,
      },
    );

    return {
      success: true,
      message: "Password reset successfully",
      data: response.data,
    };
  } catch (error: any) {
    return {
      success: false,
      errors: {
        newPassword: error.response?.data?.message || "Something went wrong",
      },
    };
  }
}
