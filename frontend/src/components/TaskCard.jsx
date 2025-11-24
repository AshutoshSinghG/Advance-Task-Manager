import React from 'react';

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
    const statusColors = {
        'todo': 'badge-todo',
        'in-progress': 'badge-in-progress',
        'done': 'badge-done',
    };

    const priorityColors = {
        'low': 'badge-low',
        'medium': 'badge-medium',
        'high': 'badge-high',
    };

    const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'done';

    return (
        <div className={`card animate-fade-in ${isOverdue ? 'border-l-4 border-red-500' : ''}`}>
            <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-semibold text-gray-900 flex-1">{task.title}</h3>
                <div className="flex space-x-2">
                    <button
                        onClick={() => onEdit(task)}
                        className="text-primary-600 hover:text-primary-700 p-1"
                        title="Edit task"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </button>
                    <button
                        onClick={() => onDelete(task._id)}
                        className="text-red-600 hover:text-red-700 p-1"
                        title="Delete task"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>
            </div>

            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{task.description}</p>

            <div className="flex items-center justify-between mb-3">
                <div className="flex space-x-2">
                    <span className={statusColors[task.status]}>{task.status}</span>
                    <span className={priorityColors[task.priority]}>{task.priority}</span>
                    {isOverdue && <span className="badge bg-red-100 text-red-800">Overdue</span>}
                </div>
            </div>

            <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">
                    Due: {new Date(task.dueDate).toLocaleDateString()}
                </span>
                <select
                    value={task.status}
                    onChange={(e) => onStatusChange(task._id, e.target.value)}
                    className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-primary-500"
                >
                    <option value="todo">To Do</option>
                    <option value="in-progress">In Progress</option>
                    <option value="done">Done</option>
                </select>
            </div>
        </div>
    );
};

export default TaskCard;
