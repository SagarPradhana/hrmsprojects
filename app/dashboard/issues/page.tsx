"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../layout";
import {
  AlertCircleIcon,
  BugIcon,
  ZapIcon,
  ShieldIcon,
  ChevronDownIcon,
  SearchIcon,
  FilterIcon,
  PlusIcon
} from "lucide-react";

const IssueRow = ({ issue, index }: { issue: any; index: number }) => {
  const { theme } = useTheme();

  const severityColors = {
    critical: '#EF4444',
    high: '#F59E0B',
    medium: '#06B6D4',
    low: '#10B981'
  };

  const statusColors = {
    open: '#EF4444',
    'in-progress': '#F59E0B',
    resolved: '#10B981',
    closed: '#6B7280'
  };

  const typeIcons = {
    bug: BugIcon,
    feature: ZapIcon,
    security: ShieldIcon,
    improvement: AlertCircleIcon
  };

  const TypeIcon = typeIcons[issue.type as keyof typeof typeIcons] || AlertCircleIcon;

  return (
    <motion.tr
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="hover:bg-gray-50/50 transition-colors border-b border-gray-100"
    >
      <td className="px-6 py-4">
        <div className="flex items-center space-x-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${severityColors[issue.severity as keyof typeof severityColors]}20` }}
          >
            <TypeIcon
              className="w-4 h-4"
              style={{ color: severityColors[issue.severity as keyof typeof severityColors] }}
            />
          </div>
          <div>
            <div className="font-medium text-gray-900">#{issue.id}</div>
            <div className="text-sm text-gray-500">{issue.type}</div>
          </div>
        </div>
      </td>

      <td className="px-6 py-4">
        <div>
          <div className="font-medium text-gray-900 mb-1">{issue.title}</div>
          <div className="text-sm text-gray-600 line-clamp-1">{issue.description}</div>
        </div>
      </td>

      <td className="px-6 py-4">
        <span
          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
          style={{
            backgroundColor: `${severityColors[issue.severity as keyof typeof severityColors]}20`,
            color: severityColors[issue.severity as keyof typeof severityColors]
          }}
        >
          {issue.severity}
        </span>
      </td>

      <td className="px-6 py-4">
        <span
          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
          style={{
            backgroundColor: `${statusColors[issue.status as keyof typeof statusColors]}20`,
            color: statusColors[issue.status as keyof typeof statusColors]
          }}
        >
          {issue.status.replace('-', ' ')}
        </span>
      </td>

      <td className="px-6 py-4">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-600" />
          <span className="text-sm text-gray-900">{issue.assignee}</span>
        </div>
      </td>

      <td className="px-6 py-4 text-sm text-gray-500">
        {issue.createdAt}
      </td>

      <td className="px-6 py-4 text-sm text-gray-500">
        {issue.updatedAt}
      </td>

      <td className="px-6 py-4">
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ChevronDownIcon className="w-4 h-4 text-gray-400" />
        </button>
      </td>
    </motion.tr>
  );
};

export default function IssuesPage() {
  const { theme } = useTheme();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [severityFilter, setSeverityFilter] = useState("all");

  const issues = [
    {
      id: 1001,
      title: "Login page not responsive on mobile",
      description: "The login form breaks on screens smaller than 768px width",
      type: "bug",
      severity: "high",
      status: "open",
      assignee: "Sarah Chen",
      createdAt: "Dec 10, 2024",
      updatedAt: "Dec 12, 2024"
    },
    {
      id: 1002,
      title: "Add dark mode support",
      description: "Implement dark mode theme across all components",
      type: "feature",
      severity: "medium",
      status: "in-progress",
      assignee: "Mike Johnson",
      createdAt: "Dec 8, 2024",
      updatedAt: "Dec 13, 2024"
    },
    {
      id: 1003,
      title: "Database connection timeout",
      description: "Users experiencing timeout errors during peak hours",
      type: "bug",
      severity: "critical",
      status: "open",
      assignee: "Alex Kumar",
      createdAt: "Dec 13, 2024",
      updatedAt: "Dec 13, 2024"
    },
    {
      id: 1004,
      title: "Improve search performance",
      description: "Search queries taking too long to return results",
      type: "improvement",
      severity: "medium",
      status: "resolved",
      assignee: "Emma Davis",
      createdAt: "Dec 5, 2024",
      updatedAt: "Dec 11, 2024"
    },
    {
      id: 1005,
      title: "Security vulnerability in auth",
      description: "Potential XSS vulnerability in authentication flow",
      type: "security",
      severity: "critical",
      status: "in-progress",
      assignee: "Tom Brown",
      createdAt: "Dec 12, 2024",
      updatedAt: "Dec 13, 2024"
    }
  ];

  const filteredIssues = issues.filter(issue => {
    const matchesSearch = issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || issue.status === statusFilter;
    const matchesSeverity = severityFilter === "all" || issue.severity === severityFilter;

    return matchesSearch && matchesStatus && matchesSeverity;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Issues</h1>
          <p className="text-gray-600">Track and manage project issues and bugs.</p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 rounded-xl text-white font-medium shadow-lg hover:shadow-xl transition-all duration-200 flex items-center space-x-2"
          style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
        >
          <PlusIcon className="w-4 h-4" />
          <span>New Issue</span>
        </motion.button>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm border border-gray-200/50"
      >
        <div className="flex items-center space-x-4">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search issues..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-80 rounded-lg bg-gray-50 border-0 focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all duration-200"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 rounded-lg bg-gray-50 border-0 focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all duration-200"
          >
            <option value="all">All Status</option>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>

          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="px-4 py-2 rounded-lg bg-gray-50 border-0 focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all duration-200"
          >
            <option value="all">All Severity</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        <div className="text-sm text-gray-500">
          {filteredIssues.length} of {issues.length} issues
        </div>
      </motion.div>

      {/* Issues Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200/50 overflow-hidden"
      >
        <table className="w-full">
          <thead className="bg-gray-50/50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Issue
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Title
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Severity
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Assignee
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Created
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Updated
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredIssues.map((issue, index) => (
              <IssueRow key={issue.id} issue={issue} index={index} />
            ))}
          </tbody>
        </table>

        {filteredIssues.length === 0 && (
          <div className="text-center py-16">
            <AlertCircleIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No issues found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
