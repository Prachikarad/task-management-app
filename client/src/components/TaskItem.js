import React from 'react';

const TaskItem = ({ task, onEdit, onDelete, onToggleComplete, onStatusChange }) => {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    'in-progress': 'bg-blue-100 text-blue-800 border-blue-300',
    completed: 'bg-green-100 text-green-800 border-green-300'
  };

  const priorityColors = {
    low: 'text-gray-600',
    medium: 'text-orange-600',
    high: 'text-red-600'
  };

  const formatDate = (date) => {
    if (!date) return 'No due date';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleStatusChange = (e) => {
    e.stopPropagation();
    onStatusChange(task._id, e.target.value);
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200">
      {/* Task Header */}
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-semibold text-gray-800 flex-1">
          {task.title}
        </h3>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      {/* Task Description */}
      {task.description && (
        <p className="text-gray-600 mb-4 line-clamp-2">
          {task.description}
        </p>
      )}

      {/* Task Meta Info */}
      <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
        <span className="flex items-center gap-1">
          📅 {formatDate(task.dueDate)}
        </span>
      </div>

      {/* Status Selector */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Status:
        </label>
        <select
          value={task.status}
          onChange={handleStatusChange}
          className={`w-full px-3 py-2 rounded-lg border-2 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${statusColors[task.status]}`}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => onEdit(task)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition flex-1 sm:flex-none"
        >
          ✏️ Edit
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition flex-1 sm:flex-none"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;