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
import { useRouter } from "next/navigation";

import {
  forgetPasswordSchema,
  ForgetPasswordValues,
} from "../../schemas/forgetPassword.schema";
import { forgetPasswordAction } from "../../server/forgetPassword.actions";

export default function ForgetPasswordForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ForgetPasswordValues>({
    resolver: zodResolver(forgetPasswordSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit: SubmitHandler<ForgetPasswordValues> = async (values) => {
    try {
      const response = await forgetPasswordAction(values);
      if (response.success) {
        toast.success(response.message);
        router.push("/verifyResetCode");
        router.push(`/verifyResetCode?email=${values.email}`);
      } else if (response?.errors) {
        (
          Object.keys(response.errors) as (keyof ForgetPasswordValues)[]
        ).forEach((key) => {
          setError(key, { message: response.errors[key] });
        });
      }
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  return (
    <>
      <div className="w-full ">
        <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
          <div className="text-center mb-8">
            <h2 className="font-semibold text-3xl mb-3">
              <span className="text-primary-600 mb-3">
                Fresh<span className="text-gray-700">Cart</span>{" "}
              </span>{" "}
              <br /> Forgot Password?
            </h2>
            <p className="mt-1">No worries, we'll send you a reset code</p>
          </div>

          {/* Progress bar */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 bg-primary-600 text-white ring-4 ring-primary-100">
                <FontAwesomeIcon icon={faEnvelope} className="text-xs" />
              </div>
              <div className="w-16 h-0.5 mx-2 transition-all duration-300 bg-gray-200"></div>
            </div>
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 bg-primary-600 text-white ring-4 ring-primary-100">
                <FontAwesomeIcon icon={faKey} className="text-xs" />
              </div>
              <div className="w-16 h-0.5 mx-2 transition-all duration-300 bg-gray-200"></div>
            </div>
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 bg-primary-600 text-white ring-4 ring-primary-100">
                <FontAwesomeIcon icon={faLock} className="text-xs" />
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 pb-4 ">
            <label
              className="block text-sm font-semibold text-gray-700 mb-2"
              htmlFor="email"
            >
              Email Address
            </label>
            <div className="relative email flex flex-col gap-1 mb-2">
              <input
                className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all "
                type="email"
                id="email"
                placeholder="Enter your email"
                {...register("email")}
              />
              <FontAwesomeIcon
                icon={faEnvelope}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
            </div>
            {errors.email && (
              <p className="text-red-500 ">*{errors.email.message}</p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn w-full mt-6 bg-primary-600 text-white flex justify-center items-center gap-2 hover:bg-primary-700 disabled:cursor-not-allowed "
            >
              {isSubmitting ? (
                <>
                  <FontAwesomeIcon icon={faSpinner} spin />
                  <span>Sending Code...</span>
                </>
              ) : (
                <>Send Reset Code</>
              )}
            </button>

            <div className="text-center">
              <Link
                href={`/login`}
                className="inline-flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors"
              >
                <FontAwesomeIcon icon={faArrowLeft} className="text-xs" />
                Back to Sign In
              </Link>
            </div>
          </form>

          <div className="text-center mt-8 pt-6 border-t border-gray-100 ">
            <p className="text-gray-600 ">
              Remember your password?
              <Link
                href={"/login"}
                className="text-primary-600 hover:text-primary-700 font-semibold ml-1"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
