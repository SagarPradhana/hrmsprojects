"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../layout";
import {
  GridIcon,
  ListIcon,
  MoreVerticalIcon,
  UsersIcon,
  CalendarIcon,
  TrendingUpIcon,
  PlusIcon,
  FolderIcon
} from "lucide-react";

const ProjectCard = ({ project, viewMode }: { project: any; viewMode: 'grid' | 'list' }) => {
  const { theme } = useTheme();

  if (viewMode === 'list') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        whileHover={{ scale: 1.01 }}
        className="rounded-xl backdrop-blur-xl bg-white/60 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 p-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 flex-1">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold"
              style={{ background: `linear-gradient(135deg, ${project.color}, ${project.color}CC)` }}
            >
              {project.name.charAt(0)}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">{project.name}</h3>
              <p className="text-sm text-gray-600">{project.description}</p>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="flex -space-x-2">
              {project.members.slice(0, 3).map((member: any, index: number) => (
                <div
                  key={index}
                  className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-r from-blue-500 to-purple-600"
                  title={member.name}
                />
              ))}
              {project.members.length > 3 && (
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-300 flex items-center justify-center text-xs font-medium">
                  +{project.members.length - 3}
                </div>
              )}
            </div>

            <div className="text-right">
              <div className="text-sm font-medium text-gray-900">{project.progress}%</div>
              <div className="w-20 h-2 bg-gray-200 rounded-full mt-1">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${project.progress}%` }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: project.color }}
                />
              </div>
            </div>

            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <MoreVerticalIcon className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="rounded-2xl backdrop-blur-xl bg-white/60 border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold"
            style={{ background: `linear-gradient(135deg, ${project.color}, ${project.color}CC)` }}
          >
            {project.name.charAt(0)}
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <MoreVerticalIcon className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2">{project.name}</h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{project.description}</p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <UsersIcon className="w-4 h-4" />
              <span>{project.members.length}</span>
            </div>
            <div className="flex items-center space-x-1">
              <CalendarIcon className="w-4 h-4" />
              <span>{project.dueDate}</span>
            </div>
          </div>
          <div className="text-sm font-medium" style={{ color: project.color }}>
            {project.progress}%
          </div>
        </div>

        <div className="mb-4">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Progress</span>
            <span>{project.tasksCompleted}/{project.totalTasks} tasks</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${project.progress}%` }}
              transition={{ duration: 1, delay: 0.2 }}
              className="h-full rounded-full"
              style={{ backgroundColor: project.color }}
            />
          </div>
        </div>

        <div className="flex -space-x-2">
          {project.members.slice(0, 4).map((member: any, index: number) => (
            <div
              key={index}
              className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-r from-blue-500 to-purple-600"
              title={member.name}
            />
          ))}
          {project.members.length > 4 && (
            <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-300 flex items-center justify-center text-xs font-medium">
              +{project.members.length - 4}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default function ProjectsPage() {
  const { theme } = useTheme();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      name: "NovaFlow Mobile App",
      description: "Complete mobile application redesign with modern UI/UX patterns and enhanced user experience.",
      color: theme.primary,
      progress: 75,
      members: [
        { name: "Sarah Chen", avatar: "" },
        { name: "Mike Johnson", avatar: "" },
        { name: "Emma Davis", avatar: "" },
        { name: "Alex Kumar", avatar: "" },
      ],
      dueDate: "Dec 15",
      tasksCompleted: 18,
      totalTasks: 24,
      status: "active"
    },
    {
      id: 2,
      name: "AI Dashboard",
      description: "Advanced analytics dashboard with machine learning insights and real-time data visualization.",
      color: theme.secondary,
      progress: 45,
      members: [
        { name: "John Doe", avatar: "" },
        { name: "Jane Smith", avatar: "" },
        { name: "Bob Wilson", avatar: "" },
      ],
      dueDate: "Jan 20",
      tasksCompleted: 12,
      totalTasks: 28,
      status: "active"
    },
    {
      id: 3,
      name: "Brand Redesign",
      description: "Complete brand identity overhaul including logo, colors, typography, and marketing materials.",
      color: theme.accent,
      progress: 90,
      members: [
        { name: "Lisa Park", avatar: "" },
        { name: "Tom Brown", avatar: "" },
      ],
      dueDate: "Nov 30",
      tasksCompleted: 27,
      totalTasks: 30,
      status: "completed"
    },
    {
      id: 4,
      name: "API Integration",
      description: "Third-party API integrations for enhanced functionality and seamless data synchronization.",
      color: "#10B981",
      progress: 30,
      members: [
        { name: "Dev Team", avatar: "" },
        { name: "QA Team", avatar: "" },
        { name: "Backend Lead", avatar: "" },
      ],
      dueDate: "Feb 10",
      tasksCompleted: 8,
      totalTasks: 26,
      status: "planning"
    },
  ];

  const filteredProjects = projects.filter(project => {
    if (filter === 'all') return true;
    return project.status === filter;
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Projects</h1>
          <p className="text-gray-600">Manage and track all your projects in one place.</p>
        </div>

        <div className="flex items-center space-x-4">
          {/* View Toggle */}
          <div className="flex items-center bg-gray-100 rounded-xl p-1">

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${viewMode === 'grid'
                ? 'bg-white shadow-sm text-blue-600'
                : 'text-gray-500 hover:text-gray-700'
                }`}
            >
              <GridIcon className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${viewMode === 'list'
                ? 'bg-white shadow-sm text-blue-600'
                : 'text-gray-500 hover:text-gray-700'
                }`}
            >
              <ListIcon className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Filters */}
          <div className="flex items-center space-x-2">
            {['all', 'active', 'completed', 'planning'].map((filterOption) => (
              <motion.button
                key={filterOption}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(filterOption)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${filter === filterOption
                  ? 'text-white shadow-lg'
                  : 'text-gray-600 bg-gray-100/50 hover:bg-gray-200/50'
                  }`}
                style={filter === filterOption ? {
                  background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`
                } : {}}
              >
                {filterOption.charAt(0).toUpperCase() + filterOption.slice(1)}
              </motion.button>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-xl text-white font-medium shadow-lg hover:shadow-xl transition-all duration-200 flex items-center space-x-2"
            style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
          >
            <PlusIcon className="w-4 h-4" />
            <span>New Project</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Projects Grid/List */}
      <AnimatePresence mode="wait">
        <motion.div
          key={viewMode}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
          }
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              viewMode={viewMode}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-16"
        >
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
            <FolderIcon className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No projects found</h3>
          <p className="text-gray-600 mb-6">Get started by creating your first project.</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-xl text-white font-medium shadow-lg hover:shadow-xl transition-all duration-200"
            style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
          >
            Create Project
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
