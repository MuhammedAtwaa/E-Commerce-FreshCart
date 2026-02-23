"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBell,
  faEnvelope,
  faMoon,
  faGlobe,
  faToggleOn,
  faToggleOff,
  faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";

export default function PreferencesTab() {
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    promotionalEmails: false,
    darkMode: false,
    language: "en",
    timezone: "UTC",
  });

  const [savedMessage, setSavedMessage] = useState("");

  const handleToggle = (key: keyof typeof preferences) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSelectChange = (key: string, value: string) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSave = () => {
    // API call would go here
    console.log("Saving preferences:", preferences);
    setSavedMessage("Preferences saved successfully!");
    setTimeout(() => setSavedMessage(""), 3000);
  };

  const handleReset = () => {
    setPreferences({
      emailNotifications: true,
      smsNotifications: false,
      pushNotifications: true,
      promotionalEmails: false,
      darkMode: false,
      language: "en",
      timezone: "UTC",
    });
  };

  return (
    <div className="space-y-6">
      {savedMessage && (
        <div className="p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center gap-2">
          <FontAwesomeIcon icon={faCheckCircle} />
          {savedMessage}
        </div>
      )}

      {/* Notification Preferences */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
            <FontAwesomeIcon icon={faBell} className="text-primary-600" />
          </div>
          Notification Preferences
        </h2>

        <div className="space-y-6">
          {/* Email Notifications */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <FontAwesomeIcon icon={faEnvelope} className="text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">
                  Email Notifications
                </h3>
                <p className="text-sm text-gray-600">
                  Receive important updates via email
                </p>
              </div>
            </div>
            <button
              onClick={() => handleToggle("emailNotifications")}
              className="text-3xl transition-all"
            >
              <FontAwesomeIcon
                icon={preferences.emailNotifications ? faToggleOn : faToggleOff}
                className={
                  preferences.emailNotifications
                    ? "text-green-500"
                    : "text-gray-400"
                }
              />
            </button>
          </div>

          {/* SMS Notifications */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all">
            <div>
              <h3 className="font-semibold text-gray-900">SMS Notifications</h3>
              <p className="text-sm text-gray-600">
                Receive SMS alerts for important events
              </p>
            </div>
            <button
              onClick={() => handleToggle("smsNotifications")}
              className="text-3xl transition-all"
            >
              <FontAwesomeIcon
                icon={preferences.smsNotifications ? faToggleOn : faToggleOff}
                className={
                  preferences.smsNotifications
                    ? "text-green-500"
                    : "text-gray-400"
                }
              />
            </button>
          </div>

          {/* Push Notifications */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all">
            <div>
              <h3 className="font-semibold text-gray-900">
                Push Notifications
              </h3>
              <p className="text-sm text-gray-600">
                Receive push notifications in your browser
              </p>
            </div>
            <button
              onClick={() => handleToggle("pushNotifications")}
              className="text-3xl transition-all"
            >
              <FontAwesomeIcon
                icon={preferences.pushNotifications ? faToggleOn : faToggleOff}
                className={
                  preferences.pushNotifications
                    ? "text-green-500"
                    : "text-gray-400"
                }
              />
            </button>
          </div>

          {/* Promotional Emails */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all">
            <div>
              <h3 className="font-semibold text-gray-900">
                Promotional Emails
              </h3>
              <p className="text-sm text-gray-600">
                Receive offers, promotions, and newsletters
              </p>
            </div>
            <button
              onClick={() => handleToggle("promotionalEmails")}
              className="text-3xl transition-all"
            >
              <FontAwesomeIcon
                icon={preferences.promotionalEmails ? faToggleOn : faToggleOff}
                className={
                  preferences.promotionalEmails
                    ? "text-green-500"
                    : "text-gray-400"
                }
              />
            </button>
          </div>
        </div>
      </div>

      {/* Display Preferences */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
            <FontAwesomeIcon icon={faMoon} className="text-primary-600" />
          </div>
          Display Preferences
        </h2>

        <div className="space-y-6">
          {/* Dark Mode */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all">
            <div>
              <h3 className="font-semibold text-gray-900">Dark Mode</h3>
              <p className="text-sm text-gray-600">
                Enable dark theme for the application
              </p>
            </div>
            <button
              onClick={() => handleToggle("darkMode")}
              className="text-3xl transition-all"
            >
              <FontAwesomeIcon
                icon={preferences.darkMode ? faToggleOn : faToggleOff}
                className={
                  preferences.darkMode ? "text-green-500" : "text-gray-400"
                }
              />
            </button>
          </div>

          {/* Language */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <FontAwesomeIcon
                icon={faGlobe}
                className="mr-2 text-primary-600"
              />
              Language
            </label>
            <select
              value={preferences.language}
              onChange={(e) => handleSelectChange("language", e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="en">English</option>
              <option value="ar">العربية</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
            </select>
          </div>

          {/* Timezone */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Timezone
            </label>
            <select
              value={preferences.timezone}
              onChange={(e) => handleSelectChange("timezone", e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="UTC">UTC</option>
              <option value="EST">Eastern Standard Time</option>
              <option value="CST">Central Standard Time</option>
              <option value="MST">Mountain Standard Time</option>
              <option value="PST">Pacific Standard Time</option>
              <option value="GMT">Greenwich Mean Time</option>
              <option value="CET">Central European Time</option>
              <option value="IST">Indian Standard Time</option>
              <option value="JST">Japan Standard Time</option>
              <option value="AEST">Australian Eastern Standard Time</option>
            </select>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex gap-4">
        <button
          onClick={handleSave}
          className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-all"
        >
          Save Preferences
        </button>
        <button
          onClick={handleReset}
          className="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
        >
          Reset to Default
        </button>
      </div>
    </div>
  );
}
