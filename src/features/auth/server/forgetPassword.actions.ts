"use server";
import axios from "axios";

export async function forgetPasswordAction(values: { email: string }) {
  try {
    const response = await axios.post(
      "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",
      { email: values.email },
    );

    return {
      success: true,
      message: "Reset code sent successfully",
      data: response.data,
    };
  } catch (error: any) {
    return {
      success: false,
      errors: {
        email: error.response?.data?.message || "Something went wrong",
      },
    };
  }
}
