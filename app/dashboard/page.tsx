"use client";

import { motion } from "framer-motion";
import { useTheme } from "./layout";
import {
  TrendingUpIcon,
  CheckCircleIcon,
  ClockIcon,
  AlertTriangleIcon,
  PlusIcon
} from "lucide-react";

const StatCard = ({
  title,
  value,
  change,
  icon: Icon,
  color,
  delay = 0
}: {
  title: string;
  value: string;
  change: string;
  icon: any;
  color: string;
  delay?: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="glass-card p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${color}20` }}
        >
          <Icon className="w-6 h-6" style={{ color }} />
        </div>
        <span className="text-sm font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">
          {change}
        </span>
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
      <p className="text-gray-600 text-sm">{title}</p>
    </motion.div>
  );
};

const CircularProgress = ({ percentage, color, size = 120 }: {
  percentage: number;
  color: string;
  size?: number;
}) => {
  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#E5E7EB"
          strokeWidth="8"
          fill="none"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={strokeDasharray}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-bold text-gray-900">{percentage}%</span>
      </div>
    </div>
  );
};

export default function DashboardPage() {
  const { theme } = useTheme();

  const stats = [
    {
      title: "Total Tasks",
      value: "248",
      change: "+12%",
      icon: CheckCircleIcon,
      color: theme.primary,
    },
    {
      title: "Completed",
      value: "186",
      change: "+8%",
      icon: TrendingUpIcon,
      color: "#10B981",
    },
    {
      title: "In Progress",
      value: "42",
      change: "+5%",
      icon: ClockIcon,
      color: theme.accent,
    },
    {
      title: "Issues",
      value: "12",
      change: "-3%",
      icon: AlertTriangleIcon,
      color: "#EF4444",
    },
  ];

  const recentActivity = [
    { user: "Sarah Chen", action: "completed task", item: "UI Design Review", time: "2 min ago" },
    { user: "Mike Johnson", action: "created project", item: "Mobile App Redesign", time: "15 min ago" },
    { user: "Emma Davis", action: "resolved issue", item: "Login Bug Fix", time: "1 hour ago" },
    { user: "Alex Kumar", action: "updated task", item: "Database Migration", time: "2 hours ago" },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="page-header flex items-center justify-between">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-description">Welcome back! Here's what's happening with your projects.</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn btn-primary"
        >
          Generate Report
        </motion.button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} delay={index * 0.1} />
        ))}
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Progress Overview */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-1 glass-card p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Project Progress</h3>
          <div className="flex flex-col items-center space-y-6">
            <CircularProgress percentage={75} color={theme.primary} />
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Overall Completion</p>
              <div className="flex items-center space-x-4 text-xs">
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span>Completed</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                  <span>Remaining</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2 glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="flex items-center space-x-4 p-3 rounded-xl hover:bg-gray-50/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-medium">
                  {activity.user.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">{activity.user}</span> {activity.action}{' '}
                    <span className="font-medium text-blue-600">{activity.item}</span>
                  </p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="glass-card p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: "Create Project", desc: "Start a new project", color: theme.primary },
            { title: "Add Task", desc: "Create a new task", color: theme.accent },
            { title: "Invite Team", desc: "Add team members", color: theme.secondary },
          ].map((action, index) => (
            <motion.button
              key={action.title}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="p-4 rounded-xl border-2 border-dashed border-gray-300 hover:border-blue-400 transition-all duration-200 text-left group"
            >
              <div
                className="w-8 h-8 rounded-lg mb-3 flex items-center justify-center group-hover:scale-110 transition-transform"
                style={{ backgroundColor: `${action.color}20` }}
              >
                <PlusIcon className="w-4 h-4" style={{ color: action.color }} />
              </div>
              <h4 className="font-medium text-gray-900 mb-1">{action.title}</h4>
              <p className="text-sm text-gray-600">{action.desc}</p>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
