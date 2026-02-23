

"use server";

import axios, { AxiosRequestConfig } from "axios";
import { cookies } from "next/headers";
import { OrdersResponse } from "../types/orders.types";

export async function getUserOrders({ id }: { id?: string }): Promise<OrdersResponse> {
  // حماية ضد عدم وجود id
  if (!id) {
    throw new Error("User ID is required to fetch orders");
  }

  // جلب الكوكيز
  const cookieStore = cookies(); // بدون await
  const token = (await cookieStore).get("token")?.value || null;

  if (!token) {
    throw new Error("Authentication required");
  }

  try {
    const options: AxiosRequestConfig = {
      url: `https://ecommerce.routemisr.com/api/v1/orders/user/${id}`,
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`, // إضافة التوكن
      },
    };

    const { data } = await axios.request(options);

    // حماية ضد رد فارغ
    if (!data || !Array.isArray(data)) {
      throw new Error("Invalid response from server");
    }

    return data;
  } catch (error: any) {
    console.error("Error fetching orders:", error.response?.data || error.message);
    throw new Error(error.response?.data?.message || "Failed to fetch orders");
  }
}