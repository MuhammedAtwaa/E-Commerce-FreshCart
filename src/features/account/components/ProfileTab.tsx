"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faEnvelope,
  faPhone,
  faCalendarDays,
  faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";

interface ProfileTabProps {
  user: any;
}

export default function ProfileTab({ user }: ProfileTabProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
  });

  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // API call would go here
    console.log("Updated profile:", formData);
    setIsEditing(false);
    setSuccessMessage("Profile updated successfully!");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const joinDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Header with User Info */}
      <div className="bg-linear-to-r from-primary-500 to-primary-600 px-8 py-12">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center text-primary-600 shadow-lg">
            <FontAwesomeIcon icon={faUser} className="text-5xl" />
          </div>
          <div className="text-white">
            <h3 className="text-3xl font-bold">{user?.name || "User"}</h3>
            <p className="text-primary-100 text-lg mt-1">Welcome back!</p>
          </div>
        </div>
      </div>

      {/* Account Details */}
      <div className="p-8">
        {successMessage && (
          <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center gap-2">
            <FontAwesomeIcon icon={faCheckCircle} />
            {successMessage}
          </div>
        )}

        {!isEditing ? (
          // View Mode
          <div className="space-y-6">
            {/* Email */}
            <div className="flex items-center gap-4 pb-6 border-b border-gray-200">
              <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                <FontAwesomeIcon icon={faEnvelope} className="text-2xl" />
              </div>
              <div className="grow">
                <p className="text-gray-500 text-sm font-medium">
                  Email Address
                </p>
                <p className="text-gray-900 font-semibold text-lg">
                  {user?.email || "Not provided"}
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4 pb-6 border-b border-gray-200">
              <div className="w-14 h-14 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
                <FontAwesomeIcon icon={faPhone} className="text-2xl" />
              </div>
              <div className="grow">
                <p className="text-gray-500 text-sm font-medium">
                  Phone Number
                </p>
                <p className="text-gray-900 font-semibold text-lg">
                  {user?.phone || "Not provided"}
                </p>
              </div>
            </div>

            {/* Member Since */}
            <div className="flex items-center gap-4 pb-6 border-b border-gray-200">
              <div className="w-14 h-14 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600">
                <FontAwesomeIcon icon={faCalendarDays} className="text-2xl" />
              </div>
              <div className="grow">
                <p className="text-gray-500 text-sm font-medium">
                  Member Since
                </p>
                <p className="text-gray-900 font-semibold text-lg">
                  {joinDate}
                </p>
              </div>
            </div>

            {/* Account Status */}
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
              <span className="text-green-900 font-semibold">
                Account Status
              </span>
              <span className="px-4 py-2 bg-green-200 text-green-900 rounded-full text-sm font-bold">
                Active
              </span>
            </div>

            {/* Edit Button */}
            <div className="pt-4 flex gap-4">
              <button
                onClick={() => setIsEditing(true)}
                className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-all"
              >
                Edit Profile
              </button>
            </div>
          </div>
        ) : (
          // Edit Mode
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Enter your full name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Enter your email"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Enter your phone number"
              />
            </div>

            {/* Buttons */}
            <div className="pt-4 flex gap-4">
              <button
                type="submit"
                className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-all"
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
