"use client";
import { faSpinner, faUserPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faGoogle } from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignupFormValues, signupSchema } from "../../schemas/signup.schema";
import signupAction from "../../server/signup.actions";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function SignupForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors , isSubmitting },
  } = useForm<SignupFormValues>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
      terms: false,
    },

    resolver: zodResolver(signupSchema),

    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit: SubmitHandler<SignupFormValues> = async (values) => {
    const response = await signupAction(values);
    if (response?.success) {
      toast.success(response.message);
      setTimeout(() => {
        router.push("/login");
      }, 100);
    } else {
      if(response?.errors){
        // ^ ال object.keys بتحول ال {} to []
        Object.keys(response.errors).forEach((key)=>{
          const message = response.errors[key]
          setError(key as keyof SignupFormValues, {
            message
          })
        })
      }
    }
  };

  return (
    <>
      {/* Right Side */}
      <div className="space-y-8 p-10 bg-white shadow rounded-xl">
        <div className="text-center">
          <h2 className="font-semibold text-3xl">Create Your Account</h2>
          <p className="mt-1">Start your fresh journey with us today</p>
        </div>

        <div className="buttons flex gap-2 *:flex *:items-center *:justify-center *:w-full *:gap-2 *:hover:bg-gray-100 *:transition-colors *:duration-200">
          <button className="btn bg-transparent border border-gray-400/40">
            <FontAwesomeIcon icon={faGoogle} className="text-red-600" />
            <span>Google</span>
          </button>
          <button className="btn bg-transparent border border-gray-400/40">
            <FontAwesomeIcon icon={faFacebook} className="text-blue-600" />
            <span>Facebook</span>
          </button>
        </div>

        <div className="relative w-full h-0.5 bg-gray-300/30">
          <span className="absolute px-4 left-1/2 top-1/2 -translate-1/2 bg-white">
            or
          </span>
        </div>

        <form
          className="space-y-7 pb-4 border-b border-gray-300/30"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="name flex flex-col gap-1">
            <label htmlFor="name">Name*</label>
            <input
              className="form-control"
              type="text"
              id="name"
              placeholder="Ali"
              {...register("name")}
            />
            {errors.name && (
              <p className="text-red-500 mt-0.5">*{errors.name.message}</p>
            )}
          </div>
          <div className="email flex flex-col gap-1">
            <label htmlFor="email">Email*</label>
            <input
              className="form-control"
              type="email"
              id="email"
              placeholder="ali.route@gmail.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-red-500 mt-0.5">*{errors.email.message}</p>
            )}
          </div>

          <div className="password flex flex-col gap-1">
            <label htmlFor="password">Password*</label>
            <input
              className="form-control"
              type="password"
              id="password"
              placeholder="create a strong password"
              {...register("password")}
            />

            <div className="passord-strength flex gap-2 items-center">
              <div className="bar w-full rounded-xl overflow-hidden h-1 bg-gray-200">
                <div className="progress w-1/4 bg-red-500 h-full"></div>
              </div>
              <span>weak</span>
            </div>

            {errors.password ? (
              <p className="text-red-500 mt-0.5">*{errors.password.message}</p>
            ) : (
              <p className="text-sm -mt-2">
                Must be at least 8 characters with numbers and symbols
              </p>
            )}
          </div>

          <div className="rePassword flex flex-col gap-1">
            <label htmlFor="rePassword">Confirm Password*</label>
            <input
              className="form-control"
              type="password"
              id="rePassword"
              placeholder="confirm your password"
              {...register("rePassword")}
            />
            {errors.rePassword && (
              <p className="text-red-500 mt-0.5">
                *{errors.rePassword.message}
              </p>
            )}
          </div>
          <div className="phone flex flex-col gap-1">
            <label htmlFor="phone">Phone Number*</label>
            <input
              className="form-control"
              type="phone"
              id="phone"
              placeholder="+2 010 9751 4747"
              {...register("phone")}
            />
            {errors.phone && (
              <p className="text-red-500 mt-0.5">*{errors.phone.message}</p>
            )}
          </div>

          <div>
            <div className="terms flex items-center gap-2">
              <input
                type="checkbox"
                id="terms"
                className="accent-primary-600 size-3.5"
                {...register("terms")}
              />
              <label htmlFor="terms">
                I agree to the{" "}
                <Link
                  href={"/terms"}
                  className="text-primary-600 hover:underline"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href={"/privacy-policy"}
                  className="text-primary-600 hover:underline"
                >
                  Privacy Policy*
                </Link>
              </label>
            </div>
            {errors.terms && (
              <p className="text-red-500 mt-0.5">*{errors.terms.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn w-full bg-primary-600 text-white flex justify-center items-center gap-2 hover:bg-primary-700 disabled:cursor-not-allowed "
          >
            {isSubmitting ? <>
            <FontAwesomeIcon icon={faSpinner} spin />
            <span>Creating an account</span>
            </> : <>
            <FontAwesomeIcon icon={faUserPlus}  />
            <span>Create My Account</span>
            </>}
          </button>
        </form>
        <p className="text-center">
          Already have an account?{" "}
          <Link href={"/login"} className="text-primary-600 hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </>
  );
}


