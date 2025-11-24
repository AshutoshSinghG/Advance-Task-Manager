import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import TaskFilters from '../components/TaskFilters';
import taskService from '../services/taskService';
import toast from 'react-hot-toast';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [pagination, setPagination] = useState({});
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [filters, setFilters] = useState({
        page: 1,
        limit: 9,
        search: '',
        status: '',
        priority: '',
        sortBy: 'createdAt',
        sortOrder: 'desc',
    });

    // Fetch tasks
    const fetchTasks = async () => {
        try {
            setLoading(true);
            console.log('Fetching tasks with filters:', filters);
            const response = await taskService.getAllTasks(filters);
            console.log('API Response:', response);
            console.log('Tasks data:', response.data);
            setTasks(response.data.tasks || []);
            setPagination(response.data.pagination || {});
        } catch (error) {
            console.error('Error fetching tasks:', error);
            console.error('Error response:', error.response);
            toast.error(error.response?.data?.message || 'Failed to fetch tasks');
            setTasks([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, [filters]);

    // Handle create/update task
    const handleSubmitTask = async (taskData) => {
        try {
            if (editingTask) {
                await taskService.updateTask(editingTask._id, taskData);
                toast.success('Task updated successfully');
            } else {
                await taskService.createTask(taskData);
                toast.success('Task created successfully');
            }
            setShowModal(false);
            setEditingTask(null);
            fetchTasks();
        } catch (error) {
            console.error('Error saving task:', error);
        }
    };

    // Handle delete task
    const handleDeleteTask = async (id) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                await taskService.deleteTask(id);
                toast.success('Task deleted successfully');
                fetchTasks();
            } catch (error) {
                console.error('Error deleting task:', error);
            }
        }
    };

    // Handle status change
    const handleStatusChange = async (id, status) => {
        try {
            await taskService.updateTask(id, { status });
            toast.success('Status updated');
            fetchTasks();
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    // Handle edit task
    const handleEditTask = (task) => {
        setEditingTask(task);
        setShowModal(true);
    };

    // Handle pagination
    const handlePageChange = (newPage) => {
        setFilters({ ...filters, page: newPage });
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">My Tasks</h1>
                        <p className="text-gray-600 mt-1">Manage and organize your tasks efficiently</p>
                    </div>
                    <button
                        onClick={() => {
                            setEditingTask(null);
                            setShowModal(true);
                        }}
                        className="btn-primary flex items-center space-x-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        <span>New Task</span>
                    </button>
                </div>

                {/* Filters */}
                <TaskFilters filters={filters} onFilterChange={setFilters} />

                {/* Tasks Grid */}
                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                    </div>
                ) : tasks.length === 0 ? (
                    <div className="text-center py-12">
                        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        <h3 className="mt-2 text-sm font-medium text-gray-900">No tasks found</h3>
                        <p className="mt-1 text-sm text-gray-500">Get started by creating a new task.</p>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {tasks.map((task) => (
                                <TaskCard
                                    key={task._id}
                                    task={task}
                                    onEdit={handleEditTask}
                                    onDelete={handleDeleteTask}
                                    onStatusChange={handleStatusChange}
                                />
                            ))}
                        </div>

                        {/* Pagination */}
                        {pagination.totalPages > 1 && (
                            <div className="mt-8 flex items-center justify-center space-x-2">
                                <button
                                    onClick={() => handlePageChange(pagination.currentPage - 1)}
                                    disabled={pagination.currentPage === 1}
                                    className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Previous
                                </button>
                                <span className="text-sm text-gray-700">
                                    Page {pagination.currentPage} of {pagination.totalPages}
                                </span>
                                <button
                                    onClick={() => handlePageChange(pagination.currentPage + 1)}
                                    disabled={pagination.currentPage === pagination.totalPages}
                                    className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </>
                )}

                {/* Modal for Task Form */}
                {showModal && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                        <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                            <div className="p-6">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                                    {editingTask ? 'Edit Task' : 'Create New Task'}
                                </h2>
                                <TaskForm
                                    task={editingTask}
                                    onSubmit={handleSubmitTask}
                                    onCancel={() => {
                                        setShowModal(false);
                                        setEditingTask(null);
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
