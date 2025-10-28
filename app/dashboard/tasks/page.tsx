"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../layout";
import {
  PlusIcon,
  MoreVerticalIcon,
  UserIcon,
  CalendarIcon,
  FlagIcon,
  MessageSquareIcon
} from "lucide-react";

const TaskCard = ({ task, onDragStart }: { task: any; onDragStart: (e: any, task: any) => void }) => {
  const { theme } = useTheme();

  const priorityColors = {
    high: '#EF4444',
    medium: '#F59E0B',
    low: '#10B981'
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ scale: 1.02 }}
      draggable
      onDragStart={(e) => onDragStart(e, task)}
      className="bg-white rounded-xl shadow-sm border border-gray-200/50 p-4 cursor-grab active:cursor-grabbing hover:shadow-md transition-all duration-200"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: priorityColors[task.priority as keyof typeof priorityColors] }}
          />
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            {task.priority}
          </span>
        </div>
        <button className="p-1 hover:bg-gray-100 rounded transition-colors">
          <MoreVerticalIcon className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2">{task.title}</h4>
      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{task.description}</p>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {task.assignee && (
            <div className="flex items-center space-x-1">
              <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-600" />
              <span className="text-xs text-gray-500">{task.assignee}</span>
            </div>
          )}
          {task.dueDate && (
            <div className="flex items-center space-x-1 text-xs text-gray-500">
              <CalendarIcon className="w-3 h-3" />
              <span>{task.dueDate}</span>
            </div>
          )}
        </div>

        {task.comments > 0 && (
          <div className="flex items-center space-x-1 text-xs text-gray-500">
            <MessageSquareIcon className="w-3 h-3" />
            <span>{task.comments}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const KanbanColumn = ({
  title,
  tasks,
  color,
  onDrop,
  onDragOver
}: {
  title: string;
  tasks: any[];
  color: string;
  onDrop: (e: any) => void;
  onDragOver: (e: any) => void;
}) => {
  return (
    <div
      className="flex-1 min-w-80"
      onDrop={onDrop}
      onDragOver={onDragOver}
    >
      <div className="mb-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: color }}
            />
            <h3 className="font-semibold text-gray-900">{title}</h3>
            <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
              {tasks.length}
            </span>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <PlusIcon className="w-4 h-4 text-gray-400" />
          </motion.button>
        </div>
        <div className="h-1 rounded-full bg-gray-200">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            className="h-full rounded-full"
            style={{ backgroundColor: color }}
          />
        </div>
      </div>

      <div className="space-y-3 min-h-96">
        <AnimatePresence>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDragStart={(e, task) => {
                e.dataTransfer.setData('text/plain', JSON.stringify(task));
              }}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default function TasksPage() {
  const { theme } = useTheme();
  const [tasks, setTasks] = useState({
    todo: [
      {
        id: 1,
        title: "Design System Updates",
        description: "Update color palette and typography scales for better consistency",
        priority: "high",
        assignee: "Sarah Chen",
        dueDate: "Dec 15",
        comments: 3
      },
      {
        id: 2,
        title: "User Research Analysis",
        description: "Analyze user feedback from recent interviews and surveys",
        priority: "medium",
        assignee: "Mike Johnson",
        dueDate: "Dec 18",
        comments: 1
      }
    ],
    inProgress: [
      {
        id: 3,
        title: "Mobile App Prototype",
        description: "Create interactive prototype for mobile application",
        priority: "high",
        assignee: "Emma Davis",
        dueDate: "Dec 20",
        comments: 5
      },
      {
        id: 4,
        title: "API Documentation",
        description: "Complete API documentation for external developers",
        priority: "low",
        assignee: "Alex Kumar",
        dueDate: "Dec 22",
        comments: 2
      }
    ],
    review: [
      {
        id: 5,
        title: "Landing Page Copy",
        description: "Review and approve new landing page content",
        priority: "medium",
        assignee: "Lisa Park",
        dueDate: "Dec 16",
        comments: 4
      }
    ],
    done: [
      {
        id: 6,
        title: "Logo Redesign",
        description: "Complete brand logo redesign with multiple variations",
        priority: "high",
        assignee: "Tom Brown",
        dueDate: "Dec 10",
        comments: 8
      },
      {
        id: 7,
        title: "Database Migration",
        description: "Migrate user data to new database structure",
        priority: "high",
        assignee: "Dev Team",
        dueDate: "Dec 12",
        comments: 12
      }
    ]
  });

  const columns = [
    { key: 'todo', title: 'To Do', color: '#6B7280' },
    { key: 'inProgress', title: 'In Progress', color: theme.accent },
    { key: 'review', title: 'Review', color: '#F59E0B' },
    { key: 'done', title: 'Done', color: '#10B981' }
  ];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetColumn: string) => {
    e.preventDefault();
    const taskData = JSON.parse(e.dataTransfer.getData('text/plain'));

    // Remove task from source column
    const newTasks = { ...tasks };
    Object.keys(newTasks).forEach(column => {
      newTasks[column as keyof typeof newTasks] = newTasks[column as keyof typeof newTasks].filter(
        task => task.id !== taskData.id
      );
    });

    // Add task to target column
    newTasks[targetColumn as keyof typeof newTasks].push(taskData);
    setTasks(newTasks);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Tasks</h1>
          <p className="text-gray-600">Organize and track your tasks with our Kanban board.</p>
        </div>

        <div className="flex items-center space-x-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 rounded-xl bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors"
          >
            Filter
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-xl text-white font-medium shadow-lg hover:shadow-xl transition-all duration-200 flex items-center space-x-2"
            style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
          >
            <PlusIcon className="w-4 h-4" />
            <span>New Task</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Kanban Board */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex space-x-6 overflow-x-auto pb-6"
      >
        {columns.map((column) => (
          <KanbanColumn
            key={column.key}
            title={column.title}
            tasks={tasks[column.key as keyof typeof tasks]}
            color={column.color}
            onDrop={(e) => handleDrop(e, column.key)}
            onDragOver={handleDragOver}
          />
        ))}
      </motion.div>
    </div>
  );
}
