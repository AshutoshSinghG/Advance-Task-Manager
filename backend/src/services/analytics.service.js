const User = require('../models/User');
const Task = require('../models/Task');
const logger = require('../utils/logger');

/**
 * Service for analytics and dashboard statistics
 */
class AnalyticsService {
    /**
     * Get dashboard statistics for admin
     */
    async getDashboardStats() {
        try {
            // Get total counts
            const [totalUsers, totalTasks, totalAdmins] = await Promise.all([
                User.countDocuments({ role: 'user' }),
                Task.countDocuments(),
                User.countDocuments({ role: 'admin' }),
            ]);

            // Get task statistics by status
            const tasksByStatus = await Task.aggregate([
                {
                    $group: {
                        _id: '$status',
                        count: { $sum: 1 },
                    },
                },
            ]);

            // Get task statistics by priority
            const tasksByPriority = await Task.aggregate([
                {
                    $group: {
                        _id: '$priority',
                        count: { $sum: 1 },
                    },
                },
            ]);

            // Get overdue tasks count
            const overdueTasks = await Task.countDocuments({
                dueDate: { $lt: new Date() },
                status: { $ne: 'done' },
            });

            // Get recent tasks
            const recentTasks = await Task.find()
                .sort({ createdAt: -1 })
                .limit(5)
                .populate('createdBy', 'name email');

            // Get recent users
            const recentUsers = await User.find()
                .sort({ createdAt: -1 })
                .limit(5)
                .select('-password -refreshTokens');

            // Get tasks per user
            const tasksPerUser = await Task.aggregate([
                {
                    $group: {
                        _id: '$createdBy',
                        count: { $sum: 1 },
                    },
                },
                {
                    $sort: { count: -1 },
                },
                {
                    $limit: 10,
                },
                {
                    $lookup: {
                        from: 'users',
                        localField: '_id',
                        foreignField: '_id',
                        as: 'user',
                    },
                },
                {
                    $unwind: '$user',
                },
                {
                    $project: {
                        userName: '$user.name',
                        userEmail: '$user.email',
                        taskCount: '$count',
                    },
                },
            ]);

            // Get completion rate
            const completedTasks = await Task.countDocuments({ status: 'done' });
            const completionRate = totalTasks > 0
                ? ((completedTasks / totalTasks) * 100).toFixed(2)
                : 0;

            logger.info('Dashboard stats retrieved');

            return {
                overview: {
                    totalUsers,
                    totalTasks,
                    totalAdmins,
                    overdueTasks,
                    completionRate: parseFloat(completionRate),
                },
                tasksByStatus: this.formatAggregationData(tasksByStatus),
                tasksByPriority: this.formatAggregationData(tasksByPriority),
                recentTasks,
                recentUsers,
                tasksPerUser,
            };
        } catch (error) {
            logger.error('Get dashboard stats error:', error.message);
            throw error;
        }
    }

    /**
     * Get user-specific statistics
     */
    async getUserStats(userId) {
        try {
            const totalTasks = await Task.countDocuments({ createdBy: userId });

            const tasksByStatus = await Task.aggregate([
                { $match: { createdBy: userId } },
                {
                    $group: {
                        _id: '$status',
                        count: { $sum: 1 },
                    },
                },
            ]);

            const tasksByPriority = await Task.aggregate([
                { $match: { createdBy: userId } },
                {
                    $group: {
                        _id: '$priority',
                        count: { $sum: 1 },
                    },
                },
            ]);

            const overdueTasks = await Task.countDocuments({
                createdBy: userId,
                dueDate: { $lt: new Date() },
                status: { $ne: 'done' },
            });

            const completedTasks = await Task.countDocuments({
                createdBy: userId,
                status: 'done',
            });

            const completionRate = totalTasks > 0
                ? ((completedTasks / totalTasks) * 100).toFixed(2)
                : 0;

            logger.debug(`User stats retrieved for user: ${userId}`);

            return {
                totalTasks,
                overdueTasks,
                completionRate: parseFloat(completionRate),
                tasksByStatus: this.formatAggregationData(tasksByStatus),
                tasksByPriority: this.formatAggregationData(tasksByPriority),
            };
        } catch (error) {
            logger.error('Get user stats error:', error.message);
            throw error;
        }
    }

    /**
     * Format aggregation data for charts
     */
    formatAggregationData(data) {
        return data.reduce((acc, item) => {
            acc[item._id] = item.count;
            return acc;
        }, {});
    }
}

module.exports = new AnalyticsService();
