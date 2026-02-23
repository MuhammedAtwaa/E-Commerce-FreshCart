"use client";
import {
  faArrowLeft,
  faEnvelope,
  faKey,
  faLock,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import {
  verifyCodeSchema,
  VerifyCodeValues,
} from "../../schemas/verify.schema";
import { verifyCodeAction } from "../../server/verifyCode.actions";
import { forgetPasswordAction } from "../../server/forgetPassword.actions";

export default function VerifyCodeForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";
  const [resending, setResending] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<VerifyCodeValues>({
    resolver: zodResolver(verifyCodeSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit: SubmitHandler<VerifyCodeValues> = async (values) => {
    try {
      const response = await verifyCodeAction({ ...values, email });
      if (response.success) {
        toast.success(response.message);
        router.push(`/reset-password?email=${email}&code=${values.code}`);
      } else if (response?.errors) {
        Object.entries(response.errors).forEach(([key, message]) => {
          setError(key as keyof VerifyCodeValues, { message });
        });
      }
    } catch {
      toast.error("Something went wrong");
    }
  };

  const handleResend = async () => {
    try {
      setResending(true);
      const response = await forgetPasswordAction({ email });
      setResending(false);
      if (response.success) {
        toast.success(response.message);
      } else {
        toast.error(response.errors?.email || "Something went wrong");
      }
    } catch {
      setResending(false);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
      <div className="text-center mb-8">
        <h2 className="font-semibold text-3xl mb-3">
          <span className="text-primary-600">
            Fresh<span className="text-gray-700">Cart</span>
          </span>
          <br /> Verify Code
        </h2>
        <p className="mt-1">
          Enter the 6-digit code sent to{" "}
          <span className="font-semibold">{email}</span>
        </p>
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

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 pb-4">
        <label
          htmlFor="code"
          className="block text-sm font-semibold text-gray-700 mb-2"
        >
          Verification Code
        </label>
        <input
          type="text"
          id="code"
          maxLength={6}
          {...register("code")}
          className="w-full mb-0 px-4 py-3 pl-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all text-center text-2xl tracking-[0.5em] font-mono"
          placeholder="••••••"
        />
        {errors.code && (
          <p className="text-red-500 mt-1">{errors.code.message}</p>
        )}

        <div className="text-sm text-gray-500 text-center mt-6">
          <p>
            Didn't receive the code?
            <button
              type="button"
              onClick={handleResend}
              disabled={resending}
              className="text-primary-700 hover:text-primary-800 font-semibold ml-1 inline-flex items-center gap-2"
            >
              {resending && (
                <FontAwesomeIcon icon={faSpinner} spin className="text-xs" />
              )}
              Resend Code
            </button>
          </p>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn w-full bg-primary-600 text-white flex justify-center items-center gap-2 hover:bg-primary-700 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <FontAwesomeIcon icon={faSpinner} spin />
              <span>Verifying...</span>
            </>
          ) : (
            "Verify Code"
          )}
        </button>

        <div className="text-center">
          <Link
            href={`/forget-password`}
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600 font-medium transition-colors"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="text-xs" /> Change
            email address
          </Link>
        </div>
      </form>
    </div>
  );
}
