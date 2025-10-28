"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../layout";
import {
  UserIcon,
  BellIcon,
  ShieldIcon,
  PaletteIcon,
  SaveIcon,
  CameraIcon
} from "lucide-react";

const SettingsSection = ({
  title,
  description,
  icon: Icon,
  children
}: {
  title: string;
  description: string;
  icon: any;
  children: React.ReactNode;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-sm border border-gray-200/50 p-6"
    >
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
          <Icon className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
      </div>
      {children}
    </motion.div>
  );
};

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [profile, setProfile] = useState({
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    title: "Senior Product Designer",
    bio: "Passionate about creating intuitive user experiences and building design systems that scale.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  });

  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    desktop: false,
    marketing: false
  });

  const [security, setSecurity] = useState({
    twoFactor: true,
    loginAlerts: true,
    sessionTimeout: "30"
  });

  const themes = [
    { name: 'Ocean', primary: '#0EA5E9', secondary: '#06B6D4', accent: '#8B5CF6' },
    { name: 'Forest', primary: '#10B981', secondary: '#059669', accent: '#F59E0B' },
    { name: 'Sunset', primary: '#F59E0B', secondary: '#EF4444', accent: '#8B5CF6' },
    { name: 'Purple', primary: '#8B5CF6', secondary: '#A855F7', accent: '#06B6D4' },
    { name: 'Rose', primary: '#F43F5E', secondary: '#EC4899', accent: '#10B981' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
          <p className="text-gray-600">Manage your account settings and preferences.</p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 rounded-xl text-white font-medium shadow-lg hover:shadow-xl transition-all duration-200 flex items-center space-x-2"
          style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
        >
          <SaveIcon className="w-4 h-4" />
          <span>Save Changes</span>
        </motion.button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Settings */}
        <SettingsSection
          title="Profile Information"
          description="Update your personal information and profile picture"
          icon={UserIcon}
        >
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <img
                  src={profile.avatar}
                  alt="Profile"
                  className="w-20 h-20 rounded-full object-cover"
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute -bottom-1 -right-1 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg"
                >
                  <CameraIcon className="w-4 h-4" />
                </motion.button>
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{profile.name}</h4>
                <p className="text-sm text-gray-600">{profile.title}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-gray-50 border-0 focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all duration-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-gray-50 border-0 focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all duration-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Job Title
                </label>
                <input
                  type="text"
                  value={profile.title}
                  onChange={(e) => setProfile({ ...profile, title: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-gray-50 border-0 focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all duration-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bio
                </label>
                <textarea
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 rounded-lg bg-gray-50 border-0 focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all duration-200 resize-none"
                />
              </div>
            </div>
          </div>
        </SettingsSection>

        {/* Notification Settings */}
        <SettingsSection
          title="Notifications"
          description="Configure how you receive notifications"
          icon={BellIcon}
        >
          <div className="space-y-4">
            {Object.entries(notifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-900 capitalize">
                    {key === 'twoFactor' ? 'Two Factor' : key} Notifications
                  </h4>
                  <p className="text-sm text-gray-600">
                    {key === 'email' && 'Receive notifications via email'}
                    {key === 'push' && 'Receive push notifications on mobile'}
                    {key === 'desktop' && 'Show desktop notifications'}
                    {key === 'marketing' && 'Receive marketing and promotional emails'}
                  </p>
                </div>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setNotifications({ ...notifications, [key]: !value })}
                  className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${value ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                >
                  <motion.div
                    animate={{ x: value ? 24 : 2 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                  />
                </motion.button>
              </div>
            ))}
          </div>
        </SettingsSection>

        {/* Security Settings */}
        <SettingsSection
          title="Security & Privacy"
          description="Manage your account security settings"
          icon={ShieldIcon}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-gray-900">Two-Factor Authentication</h4>
                <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
              </div>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setSecurity({ ...security, twoFactor: !security.twoFactor })}
                className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${security.twoFactor ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
              >
                <motion.div
                  animate={{ x: security.twoFactor ? 24 : 2 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                />
              </motion.button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-gray-900">Login Alerts</h4>
                <p className="text-sm text-gray-600">Get notified of new login attempts</p>
              </div>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setSecurity({ ...security, loginAlerts: !security.loginAlerts })}
                className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${security.loginAlerts ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
              >
                <motion.div
                  animate={{ x: security.loginAlerts ? 24 : 2 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                />
              </motion.button>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Session Timeout (minutes)
              </label>
              <select
                value={security.sessionTimeout}
                onChange={(e) => setSecurity({ ...security, sessionTimeout: e.target.value })}
                className="w-full px-4 py-2 rounded-lg bg-gray-50 border-0 focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all duration-200"
              >
                <option value="15">15 minutes</option>
                <option value="30">30 minutes</option>
                <option value="60">1 hour</option>
                <option value="120">2 hours</option>
                <option value="0">Never</option>
              </select>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors font-medium"
              >
                Change Password
              </motion.button>
            </div>
          </div>
        </SettingsSection>

        {/* Theme Settings */}
        <SettingsSection
          title="Appearance"
          description="Customize the look and feel of your dashboard"
          icon={PaletteIcon}
        >
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Color Theme</h4>
              <div className="grid grid-cols-2 gap-3">
                {themes.map((themeOption) => (
                  <motion.button
                    key={themeOption.name}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setTheme(themeOption)}
                    className={`p-3 rounded-lg border-2 transition-all duration-200 ${theme.name === themeOption.name
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                      }`}
                  >
                    <div className="flex items-center space-x-2 mb-2">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: themeOption.primary }}
                      />
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: themeOption.secondary }}
                      />
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: themeOption.accent }}
                      />
                    </div>
                    <div className="text-sm font-medium text-gray-900 text-left">
                      {themeOption.name}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-900">Dark Mode</h4>
                  <p className="text-sm text-gray-600">Switch to dark theme</p>
                </div>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="relative w-12 h-6 rounded-full bg-gray-300 transition-colors duration-200"
                >
                  <motion.div
                    animate={{ x: 2 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                  />
                </motion.button>
              </div>
            </div>
          </div>
        </SettingsSection>
      </div>
    </div>
  );
}
