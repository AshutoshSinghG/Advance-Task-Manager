import React, { useState, useEffect } from 'react';
import adminService from '../../services/adminService';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await adminService.getDashboardAnalytics();
                setStats(response.data);
            } catch (error) {
                console.error('Error fetching stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard Overview</h1>

            {/* Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                    <h3 className="text-sm font-medium opacity-90">Total Users</h3>
                    <p className="text-3xl font-bold mt-2">{stats?.overview.totalUsers || 0}</p>
                </div>

                <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
                    <h3 className="text-sm font-medium opacity-90">Total Tasks</h3>
                    <p className="text-3xl font-bold mt-2">{stats?.overview.totalTasks || 0}</p>
                </div>

                <div className="card bg-gradient-to-br from-orange-500 to-orange-600 text-white">
                    <h3 className="text-sm font-medium opacity-90">Overdue Tasks</h3>
                    <p className="text-3xl font-bold mt-2">{stats?.overview.overdueTasks || 0}</p>
                </div>

                <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                    <h3 className="text-sm font-medium opacity-90">Completion Rate</h3>
                    <p className="text-3xl font-bold mt-2">{stats?.overview.completionRate || 0}%</p>
                </div>
            </div>

            {/* Tasks by Status */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div className="card">
                    <h3 className="text-lg font-semibold mb-4">Tasks by Status</h3>
                    <div className="space-y-3">
                        {stats?.tasksByStatus && Object.entries(stats.tasksByStatus).map(([status, count]) => (
                            <div key={status} className="flex items-center justify-between">
                                <span className="text-gray-700 capitalize">{status.replace('-', ' ')}</span>
                                <span className="font-semibold">{count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="card">
                    <h3 className="text-lg font-semibold mb-4">Tasks by Priority</h3>
                    <div className="space-y-3">
                        {stats?.tasksByPriority && Object.entries(stats.tasksByPriority).map(([priority, count]) => (
                            <div key={priority} className="flex items-center justify-between">
                                <span className="text-gray-700 capitalize">{priority}</span>
                                <span className="font-semibold">{count}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Recent Users & Tasks */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="card">
                    <h3 className="text-lg font-semibold mb-4">Recent Users</h3>
                    <div className="space-y-3">
                        {stats?.recentUsers?.map((user) => (
                            <div key={user._id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                                <div>
                                    <p className="font-medium">{user.name}</p>
                                    <p className="text-sm text-gray-600">{user.email}</p>
                                </div>
                                <span className="badge badge-{user.role}">{user.role}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="card">
                    <h3 className="text-lg font-semibold mb-4">Recent Tasks</h3>
                    <div className="space-y-3">
                        {stats?.recentTasks?.map((task) => (
                            <div key={task._id} className="p-3 bg-gray-50 rounded">
                                <p className="font-medium">{task.title}</p>
                                <div className="flex items-center space-x-2 mt-2">
                                    <span className={`badge badge-${task.status}`}>{task.status}</span>
                                    <span className={`badge badge-${task.priority}`}>{task.priority}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
