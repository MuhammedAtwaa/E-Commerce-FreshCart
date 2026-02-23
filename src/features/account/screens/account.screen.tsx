"use client";

import { useState } from "react";
import { useAppSelector } from "@/store/store";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faLock,
  faCog,
  faBell,
  faShieldAlt,
  faSignOutAlt,
  faCheckCircle,
  faExclamationCircle,
} from "@fortawesome/free-solid-svg-icons";
import ProfileTab from "../components/ProfileTab";
import SecurityTab from "../components/SecurityTab";
import PreferencesTab from "../components/PreferencesTab";


type TabType = "profile" | "security" | "preferences";

export default function AccountScreen() {
  const { userInfo } = useAppSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState<TabType>("profile");

  if (!userInfo) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Sign In Required</h2>
          <p className="text-gray-600">
            Please sign in to access your account settings
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white py-3 px-8 rounded-lg font-semibold transition-all"
            >
              Go to Login
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 border border-gray-300 hover:border-gray-400 text-gray-700 py-3 px-8 rounded-lg font-semibold transition-all"
            >
              Back Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const tabs: { id: TabType; label: string; icon: any }[] = [
    { id: "profile", label: "Profile", icon: faUser },
    { id: "security", label: "Security", icon: faLock },
    { id: "preferences", label: "Preferences", icon: faCog },
  ];

  return (
    <div className="bg-linear-to-b from-gray-50 to-white min-h-screen py-8 md:py-12">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8">
          <Link href="/" className="hover:text-primary-600 transition">
            Home
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-900 font-medium">Account Settings</span>
        </nav>

        {/* Header */}
        <div className="mb-8 md:mb-12">
          <div className="flex items-start gap-6">
            <div className="shrink-0">
              <div className="w-20 h-20 rounded-full bg-linear-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg">
                <FontAwesomeIcon
                  icon={faUser}
                  className="text-3xl text-white"
                />
              </div>
            </div>
            <div className="grow">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {userInfo.name || "Account Settings"}
              </h1>
              <p className="text-gray-600 text-lg">
                Manage your profile, security settings, and preferences
              </p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8 overflow-hidden">
          <div className="grid grid-cols-3 gap-0">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center gap-2 px-6 py-4 font-medium transition-all border-b-2 ${
                  activeTab === tab.id
                    ? "border-primary-600 text-primary-600 bg-primary-50"
                    : "border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                <FontAwesomeIcon icon={tab.icon} className="text-lg" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {activeTab === "profile" && <ProfileTab user={userInfo} />}
          {activeTab === "security" && <SecurityTab />}
          {activeTab === "preferences" && <PreferencesTab />}
        </div>
      </div>
    </div>
  );
}
