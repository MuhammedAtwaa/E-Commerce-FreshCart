"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  changePasswordSchema,
  ChangePasswordFormValues,
} from "../schemas/account.schema";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLock,
  faKey,
  faSpinner,
  faEye,
  faEyeSlash,
  faCheckCircle,
  faExclamationCircle,
} from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-toastify";

export default function SecurityTab() {
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [lastLogin, setLastLogin] = useState("2024-02-20 at 10:30 AM");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordFormValues>({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    resolver: zodResolver(changePasswordSchema),
    mode: "onBlur",
  });

  const onSubmit: SubmitHandler<ChangePasswordFormValues> = async (values) => {
    try {
      // API call would go here
      console.log("Change password:", values);
      toast.success("Password changed successfully!");
      reset();
    } catch (error) {
      toast.error("Failed to change password");
    }
  };

  const togglePasswordVisibility = (field: "current" | "new" | "confirm") => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  return (
    <div className="space-y-6">
      {/* Change Password Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Change Password
        </h2>
        <p className="text-gray-600 mb-8">
          Update your password to keep your account secure
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Current Password */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <FontAwesomeIcon
                icon={faLock}
                className="mr-2 text-primary-600"
              />
              Current Password
            </label>
            <div className="relative">
              <input
                type={showPasswords.current ? "text" : "password"}
                {...register("currentPassword")}
                placeholder="Enter your current password"
                className={`w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  errors.currentPassword
                    ? "border-red-500 bg-red-50"
                    : "border-gray-300 bg-gray-50 focus:bg-white"
                }`}
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility("current")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                <FontAwesomeIcon
                  icon={showPasswords.current ? faEyeSlash : faEye}
                />
              </button>
            </div>
            {errors.currentPassword && (
              <p className="text-red-500 text-sm mt-2">
                {errors.currentPassword.message}
              </p>
            )}
          </div>

          {/* New Password */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <FontAwesomeIcon icon={faKey} className="mr-2 text-primary-600" />
              New Password
            </label>
            <div className="relative">
              <input
                type={showPasswords.new ? "text" : "password"}
                {...register("newPassword")}
                placeholder="Enter your new password"
                className={`w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  errors.newPassword
                    ? "border-red-500 bg-red-50"
                    : "border-gray-300 bg-gray-50 focus:bg-white"
                }`}
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility("new")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                <FontAwesomeIcon
                  icon={showPasswords.new ? faEyeSlash : faEye}
                />
              </button>
            </div>
            {errors.newPassword && (
              <p className="text-red-500 text-sm mt-2">
                {errors.newPassword.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <FontAwesomeIcon icon={faKey} className="mr-2 text-primary-600" />
              Confirm Password
            </label>
            <div className="relative">
              <input
                type={showPasswords.confirm ? "text" : "password"}
                {...register("confirmPassword")}
                placeholder="Confirm your new password"
                className={`w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  errors.confirmPassword
                    ? "border-red-500 bg-red-50"
                    : "border-gray-300 bg-gray-50 focus:bg-white"
                }`}
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility("confirm")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                <FontAwesomeIcon
                  icon={showPasswords.confirm ? faEyeSlash : faEye}
                />
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-2">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <div className="pt-4 flex gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white rounded-lg font-semibold transition-all"
            >
              {isSubmitting && (
                <FontAwesomeIcon icon={faSpinner} className="animate-spin" />
              )}
              {isSubmitting ? "Updating..." : "Update Password"}
            </button>
            <button
              type="button"
              onClick={() => reset()}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>

      {/* Additional Security Options */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Two Factor Authentication */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-bold text-gray-900 mb-1">
                Two-Factor Authentication
              </h3>
              <p className="text-sm text-gray-600">
                Add an extra layer of security to your account
              </p>
            </div>
            <div
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                twoFactorEnabled
                  ? "bg-green-100 text-green-800"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {twoFactorEnabled ? "Enabled" : "Disabled"}
            </div>
          </div>
          <button className="w-full py-2 border border-primary-600 text-primary-600 hover:bg-primary-50 rounded-lg font-semibold transition-all">
            {twoFactorEnabled ? "Disable 2FA" : "Enable 2FA"}
          </button>
        </div>

        {/* Last Login */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="font-bold text-gray-900 mb-4">Last Login</h3>
          <p className="text-gray-600 mb-4">{lastLogin}</p>
          <button className="w-full py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg font-semibold transition-all">
            View Login Activity
          </button>
        </div>
      </div>

      {/* Security Tips */}
      <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-6">
        <h3 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
          <FontAwesomeIcon icon={faCheckCircle} /> Security Tips
        </h3>
        <ul className="text-blue-800 space-y-2 text-sm">
          <li>
            • Use a strong password with uppercase, lowercase, numbers, and
            symbols
          </li>
          <li>• Never share your password with anyone</li>
          <li>• Enable two-factor authentication for additional security</li>
          <li>• Regularly review your login activity</li>
          <li>• Clear your browser cache when using shared devices</li>
        </ul>
      </div>
    </div>
  );
}
