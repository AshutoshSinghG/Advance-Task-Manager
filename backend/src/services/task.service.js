const Task = require('../models/Task');
const { deleteCache } = require('../middlewares/cache');
const logger = require('../utils/logger');

/**
 * Service for task operations
 */
class TaskService {
    /**
     * Create a new task
     */
    async createTask(taskData, userId) {
        try {
            const task = await Task.create({
                ...taskData,
                createdBy: userId,
            });

            // Populate user details
            await task.populate('createdBy', 'name email');

            // Invalidate cache
            await deleteCache(`/api/tasks*`);

            logger.info(`Task created: ${task._id} by user: ${userId}`);

            return task;
        } catch (error) {
            logger.error('Create task error:', error.message);
            throw error;
        }
    }

    /**
     * Get all tasks with filtering, pagination, and sorting
     */
    async getAllTasks(filters, userId, userRole) {
        try {
            const {
                page = 1,
                limit = 10,
                status,
                priority,
                sortBy = 'createdAt',
                sortOrder = 'desc',
                search,
            } = filters;

            // Build query
            const query = {};

            // Users can only see their own tasks, admins can see all
            if (userRole !== 'admin') {
                query.createdBy = userId;
            }

            // Apply filters
            if (status) query.status = status;
            if (priority) query.priority = priority;

            // Apply search
            if (search) {
                query.$text = { $search: search };
            }

            // Calculate pagination
            const skip = (page - 1) * limit;

            // Build sort object
            const sort = {};
            sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

            // Execute query
            const tasks = await Task.find(query)
                .sort(sort)
                .skip(skip)
                .limit(parseInt(limit))
                .populate('createdBy', 'name email');

            // Get total count for pagination
            const totalTasks = await Task.countDocuments(query);

            logger.debug(`Retrieved ${tasks.length} tasks for user: ${userId}`);

            return {
                tasks,
                pagination: {
                    currentPage: parseInt(page),
                    totalPages: Math.ceil(totalTasks / limit),
                    totalTasks,
                    limit: parseInt(limit),
                },
            };
        } catch (error) {
            logger.error('Get tasks error:', error.message);
            throw error;
        }
    }

    /**
     * Get single task by ID
     */
    async getTaskById(taskId, userId, userRole) {
        try {
            const task = await Task.findById(taskId).populate('createdBy', 'name email');

            if (!task) {
                throw new Error('Task not found');
            }

            // Check ownership (users can only access their own tasks)
            if (userRole !== 'admin' && task.createdBy._id.toString() !== userId.toString()) {
                throw new Error('Access denied');
            }

            logger.debug(`Retrieved task: ${taskId}`);

            return task;
        } catch (error) {
            logger.error('Get task by ID error:', error.message);
            throw error;
        }
    }

    /**
     * Update task
     */
    async updateTask(taskId, updateData, userId, userRole) {
        try {
            const task = await Task.findById(taskId);

            if (!task) {
                throw new Error('Task not found');
            }

            // Check ownership (users can only update their own tasks)
            if (userRole !== 'admin' && task.createdBy.toString() !== userId.toString()) {
                throw new Error('Access denied');
            }

            // Update task
            Object.assign(task, updateData);
            await task.save();

            await task.populate('createdBy', 'name email');

            // Invalidate cache
            await deleteCache(`/api/tasks*`);

            logger.info(`Task updated: ${taskId} by user: ${userId}`);

            return task;
        } catch (error) {
            logger.error('Update task error:', error.message);
            throw error;
        }
    }

    /**
     * Delete task
     */
    async deleteTask(taskId, userId, userRole) {
        try {
            const task = await Task.findById(taskId);

            if (!task) {
                throw new Error('Task not found');
            }

            // Check ownership (users can only delete their own tasks)
            if (userRole !== 'admin' && task.createdBy.toString() !== userId.toString()) {
                throw new Error('Access denied');
            }

            await task.deleteOne();

            // Invalidate cache
            await deleteCache(`/api/tasks*`);

            logger.info(`Task deleted: ${taskId} by user: ${userId}`);

            return { message: 'Task deleted successfully' };
        } catch (error) {
            logger.error('Delete task error:', error.message);
            throw error;
        }
    }

    /**
     * Get tasks by status
     */
    async getTasksByStatus(status, userId, userRole) {
        try {
            const query = { status };

            // Users can only see their own tasks
            if (userRole !== 'admin') {
                query.createdBy = userId;
            }

            const tasks = await Task.find(query)
                .sort({ createdAt: -1 })
                .populate('createdBy', 'name email');

            logger.debug(`Retrieved ${tasks.length} tasks with status: ${status}`);

            return tasks;
        } catch (error) {
            logger.error('Get tasks by status error:', error.message);
            throw error;
        }
    }
}

module.exports = new TaskService();
