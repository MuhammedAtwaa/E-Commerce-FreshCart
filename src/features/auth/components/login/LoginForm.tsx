"use client";
import {
  faLock,
  faSpinner,
  faStar,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faGoogle } from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";
import { LoginFormValues, loginSchema } from "../../schemas/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { loginAction } from "../../server/login.actions";
import { useRouter } from "next/navigation";
import { setToken } from "../../server/auth.actions";
import { setAuthInfo } from "../../store/auth.slice";
import { useDispatch } from "react-redux";

export default function ForgetPasswordForm() {
  const router = useRouter();
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },

    resolver: zodResolver(loginSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
  });
  const onSubmit: SubmitHandler<LoginFormValues> = async (values) => {
    try {
      const response = await loginAction(values);
      if (response.success) {
        // * set token
        await setToken(response.data.token, values.rememberMe);
        // * isAuthenticated => true
        dispatch(
          setAuthInfo({ isAuthenticated: true, userInfo: response.data.user }),
        );

        toast.success(response?.message);
        setTimeout(() => {
          router.push("/");
        }, 100);
      } else {
        if (response?.errors) {
          Object.keys(response.errors).forEach((key) => {
            setError(key as keyof LoginFormValues, {
              message: response.errors[key],
            });
          });
        }
      }
    } catch (error) {}
  };
  return (
    <>
      {/* Right Side */}
      <div className="space-y-8 p-10 bg-white shadow rounded-xl">
        <div className="text-center">
          <h2 className="font-semibold text-3xl mb-3">
            <span className="text-primary-600 mb-3">
              Fresh<span className="text-gray-700">Cart</span>{" "}
            </span>{" "}
            <br /> Welcome Back!
          </h2>
          <p className="mt-1">
            Sign in to continue your fresh shopping experience
          </p>
        </div>

        <div className="buttons flex flex-col gap-2 *:flex *:items-center *:justify-center *:w-full *:gap-2 *:hover:bg-gray-100 *:transition-colors *:duration-200">
          <button className="btn bg-transparent border border-gray-400/40">
            <FontAwesomeIcon icon={faGoogle} className="text-red-600" />
            <span>Google</span>
          </button>
          <button className="btn bg-transparent border border-gray-400/40">
            <FontAwesomeIcon icon={faFacebook} className="text-blue-600" />
            <span>Facebook</span>
          </button>
        </div>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-gray-500 font-medium">
              OR CONTINUE WITH EMAIL
            </span>
          </div>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6 pb-4 border-b mb-6 border-gray-300/30"
        >
          <div className="email flex flex-col gap-1">
            <label htmlFor="email">Email Address</label>
            <input
              className="form-control"
              type="email"
              id="email"
              placeholder="Enter your email"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-red-500 mt-1">*{errors.email.message}</p>
            )}
          </div>

          <div className="password flex flex-col gap-1">
            <div className="flex justify-between items-center">
              <label htmlFor="password">Password</label>
              <a
                href="/forget-password"
                className="text-primary-600 hover:text-primary-700 text-sm"
              >
                Forgot Password?
              </a>
            </div>
            <input
              className="form-control"
              type="password"
              id="password"
              placeholder="Enter your password"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-red-500 mt-1">*{errors.password.message}</p>
            )}
          </div>

          <div>
            <div className="terms flex items-center gap-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="accent-primary-600 size-3.5 me-2"
                  {...register("rememberMe")}
                />
                <span>Keep me signed in</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn w-full bg-primary-600 text-white flex justify-center items-center gap-2 hover:bg-primary-700 disabled:cursor-not-allowed "
          >
            {isSubmitting ? (
              <>
                <FontAwesomeIcon icon={faSpinner} spin />
                <span>Signing In...</span>
              </>
            ) : (
              <>Sign In</>
            )}
          </button>
        </form>
        <p className="text-center">
          New to FreshCart?{" "}
          <Link
            href={"/signup"}
            className="text-primary-600 hover:text-primary-700 font-semibold ml-1"
          >
            Create an account
          </Link>
        </p>
        <div className="flex justify-center items-center gap-2 *:text-xs">
          <div className="flex items-center gap-1 text-gray-600 font-light text-sm">
            <div className="icon">
              <FontAwesomeIcon icon={faLock} />
            </div>
            <span>SSL Secured</span>
          </div>
          <div className="flex items-center gap-1 text-gray-600 font-light text-sm">
            <div className="icon">
              <FontAwesomeIcon icon={faUsers} />
            </div>
            <span>50K+ Users</span>
          </div>
          <div className="flex items-center gap-1 text-gray-600 font-light text-sm">
            <div className="icon">
              <FontAwesomeIcon icon={faStar} />
            </div>
            <span>4.9 Rating</span>
          </div>
        </div>
      </div>
    </>
  );
}
