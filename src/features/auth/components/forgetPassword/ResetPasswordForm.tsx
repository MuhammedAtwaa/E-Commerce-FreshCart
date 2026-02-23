"use client";
import {
  faEnvelope,
  faKey,
  faLock,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { useRouter, useSearchParams } from "next/navigation";

import {
  resetPasswordSchema,
  ResetPasswordFormValues,
} from "../../schemas/resetPassword.schema";
import { resetPasswordAction } from "../../server/resetPassword.actions";

export default function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";
  const code = searchParams.get("code") ?? "";

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit: SubmitHandler<ResetPasswordFormValues> = async (values) => {
    try {
      const response = await resetPasswordAction({ ...values, email, code });
      if (response.success) {
        toast.success(response.message);
        router.push("/login");
      } else if (response?.errors) {
        Object.entries(response.errors).forEach(([key, message]) => {
          setError(key as keyof ResetPasswordFormValues, { message });
        });
      }
    } catch {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <span className="text-3xl font-bold text-primary-600">
            Fresh<span className="text-gray-700">Cart</span>
          </span>
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Create New Password
        </h1>
        <p className="text-gray-600">
          Your new password must be different from previous passwords
        </p>
        {email && (
          <p className="mt-2 text-sm text-gray-500">
            Resetting password for{" "}
            <span className="font-semibold">{email}</span>
          </p>
        )}
      </div>

      {/* Progress bar */}
      <div className="flex items-center justify-center mb-8">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-primary-600 text-white ring-4 ring-primary-100">
            <FontAwesomeIcon icon={faEnvelope} className="text-xs" />
          </div>
          <div className="w-16 h-0.5 mx-2 bg-gray-200"></div>
        </div>
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-primary-600 text-white ring-4 ring-primary-100">
            <FontAwesomeIcon icon={faKey} className="text-xs" />
          </div>
          <div className="w-16 h-0.5 mx-2 bg-gray-200"></div>
        </div>
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-primary-600 text-white ring-4 ring-primary-100">
            <FontAwesomeIcon icon={faLock} className="text-xs" />
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 pb-4">
        {/* New Password */}
        <label
          className="block text-sm font-semibold text-gray-700 mb-2"
          htmlFor="newPassword"
        >
          New Password
        </label>
        <input
          type="password"
          id="newPassword"
          {...register("newPassword")}
          className="w-full mb-0 px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
          placeholder="Enter new password"
        />
        {errors.newPassword && (
          <p className="text-red-500 mt-1">{errors.newPassword.message}</p>
        )}

        {/* Confirm Password */}
        <label
          className="block text-sm font-semibold text-gray-700 mb-2 mt-6"
          htmlFor="confirmPassword"
        >
          Confirm Password
        </label>
        <input
          type="password"
          id="confirmPassword"
          {...register("confirmPassword")}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
          placeholder="Confirm new password"
        />
        {errors.confirmPassword && (
          <p className="text-red-500 mt-1">{errors.confirmPassword.message}</p>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn w-full bg-primary-600 text-white flex justify-center items-center gap-2 hover:bg-primary-700 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <FontAwesomeIcon icon={faSpinner} spin />
              <span>Resetting...</span>
            </>
          ) : (
            "Reset Password"
          )}
        </button>
      </form>
    </div>
  );
}
