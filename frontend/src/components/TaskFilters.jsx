import React from 'react';

const TaskFilters = ({ filters, onFilterChange }) => {
    return (
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                    <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                        Search
                    </label>
                    <input
                        type="text"
                        id="search"
                        value={filters.search || ''}
                        onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
                        placeholder="Search tasks..."
                        className="input text-sm"
                    />
                </div>

                <div>
                    <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
                        Status
                    </label>
                    <select
                        id="status"
                        value={filters.status || ''}
                        onChange={(e) => onFilterChange({ ...filters, status: e.target.value })}
                        className="input text-sm"
                    >
                        <option value="">All</option>
                        <option value="todo">To Do</option>
                        <option value="in-progress">In Progress</option>
                        <option value="done">Done</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-2">
                        Priority
                    </label>
                    <select
                        id="priority"
                        value={filters.priority || ''}
                        onChange={(e) => onFilterChange({ ...filters, priority: e.target.value })}
                        className="input text-sm"
                    >
                        <option value="">All</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="sortBy" className="block text-sm font-medium text-gray-700 mb-2">
                        Sort By
                    </label>
                    <select
                        id="sortBy"
                        value={filters.sortBy || 'createdAt'}
                        onChange={(e) => onFilterChange({ ...filters, sortBy: e.target.value })}
                        className="input text-sm"
                    >
                        <option value="createdAt">Created Date</option>
                        <option value="dueDate">Due Date</option>
                        <option value="priority">Priority</option>
                        <option value="status">Status</option>
                    </select>
                </div>
            </div>

            <div className="flex justify-between items-center mt-4 pt-4 border-t">
                <button
                    onClick={() => onFilterChange({ page: 1, limit: 10 })}
                    className="text-sm text-primary-600 hover: text-primary-700 font-medium"
                >
                    Clear Filters
                </button>

                <div className="flex items-center space-x-2">
                    <label className="text-sm font-medium text-gray-700">Order:</label>
                    <select
                        value={filters.sortOrder || 'desc'}
                        onChange={(e) => onFilterChange({ ...filters, sortOrder: e.target.value })}
                        className="input text-sm py-1"
                    >
                        <option value="asc">Ascending</option>
                        <option value="desc">Descending</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default TaskFilters;
