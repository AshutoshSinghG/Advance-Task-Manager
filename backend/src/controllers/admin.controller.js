const User = require('../models/User');
const Task = require('../models/Task');
const analyticsService = require('../services/analytics.service');
const { deleteCache } = require('../middlewares/cache');
const ApiResponse = require('../utils/ApiResponse');
const logger = require('../utils/logger');

/**
 * Controller for admin operations
 */
class AdminController {
    /**
     * @desc    Get all users with filtering and pagination
     * @route   GET /api/admin/users
     * @access  Private (Admin only)
     */
    async getAllUsers(req, res, next) {
        try {
            const {
                page = 1,
                limit = 10,
                role,
                search,
                sortBy = 'createdAt',
                sortOrder = 'desc',
            } = req.query;

            // Build query
            const query = {};
            if (role) query.role = role;
            if (search) {
                query.$or = [
                    { name: { $regex: search, $options: 'i' } },
                    { email: { $regex: search, $options: 'i' } },
                ];
            }

            // Calculate pagination
            const skip = (page - 1) * limit;

            // Build sort object
            const sort = {};
            sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

            // Execute query
            const users = await User.find(query)
                .select('-password -refreshTokens')
                .sort(sort)
                .skip(skip)
                .limit(parseInt(limit));

            const totalUsers = await User.countDocuments(query);

            return ApiResponse.success(res, {
                users,
                pagination: {
                    currentPage: parseInt(page),
                    totalPages: Math.ceil(totalUsers / limit),
                    totalUsers,
                    limit: parseInt(limit),
                },
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * @desc    Get single user by ID
     * @route   GET /api/admin/users/:id
     * @access  Private (Admin only)
     */
    async getUserById(req, res, next) {
        try {
            const user = await User.findById(req.params.id).select('-password -refreshTokens');

            if (!user) {
                return ApiResponse.error(res, 'User not found', 404);
            }

            // Get user's task count
            const taskCount = await Task.countDocuments({ createdBy: user._id });

            return ApiResponse.success(res, {
                user,
                taskCount,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * @desc    Create a new user (Admin only)
     * @route   POST /api/admin/users
     * @access  Private (Admin only)
     */
    async createUser(req, res, next) {
        try {
            const user = await User.create(req.body);

            logger.info(`User created by admin: ${user.email}`);

            return ApiResponse.created(res, { user }, 'User created successfully');
        } catch (error) {
            if (error.code === 11000) {
                return ApiResponse.error(res, 'Email already exists', 400);
            }
            next(error);
        }
    }

    /**
     * @desc    Update user
     * @route   PUT /api/admin/users/:id
     * @access  Private (Admin only)
     */
    async updateUser(req, res, next) {
        try {
            const user = await User.findById(req.params.id);

            if (!user) {
                return ApiResponse.error(res, 'User not found', 404);
            }

            // Update fields
            Object.assign(user, req.body);
            await user.save();

            logger.info(`User updated by admin: ${user._id}`);

            return ApiResponse.success(res, { user }, 'User updated successfully');
        } catch (error) {
            next(error);
        }
    }

    /**
     * @desc    Delete user
     * @route   DELETE /api/admin/users/:id
     * @access  Private (Admin only)
     */
    async deleteUser(req, res, next) {
        try {
            const user = await User.findById(req.params.id);

            if (!user) {
                return ApiResponse.error(res, 'User not found', 404);
            }

            // Delete user's tasks
            await Task.deleteMany({ createdBy: user._id });

            // Delete user
            await user.deleteOne();

            // Invalidate cache
            await deleteCache('*');

            logger.info(`User deleted by admin: ${req.params.id}`);

            return ApiResponse.success(res, null, 'User and associated tasks deleted successfully');
        } catch (error) {
            next(error);
        }
    }

    /**
     * @desc    Get all tasks (admin can see all tasks from all users)
     * @route   GET /api/admin/tasks
     * @access  Private (Admin only)
     */
    async getAllTasks(req, res, next) {
        try {
            const {
                page = 1,
                limit = 10,
                status,
                priority,
                sortBy = 'createdAt',
                sortOrder = 'desc',
                search,
                userId,
            } = req.query;

            // Build query
            const query = {};
            if (status) query.status = status;
            if (priority) query.priority = priority;
            if (userId) query.createdBy = userId;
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
                .populate('createdBy', 'name email role');

            const totalTasks = await Task.countDocuments(query);

            return ApiResponse.success(res, {
                tasks,
                pagination: {
                    currentPage: parseInt(page),
                    totalPages: Math.ceil(totalTasks / limit),
                    totalTasks,
                    limit: parseInt(limit),
                },
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * @desc    Delete task (admin can delete any task)
     * @route   DELETE /api/admin/tasks/:id
     * @access  Private (Admin only)
     */
    async deleteTask(req, res, next) {
        try {
            const task = await Task.findById(req.params.id);

            if (!task) {
                return ApiResponse.error(res, 'Task not found', 404);
            }

            await task.deleteOne();

            // Invalidate cache
            await deleteCache('*');

            logger.info(`Task deleted by admin: ${req.params.id}`);

            return ApiResponse.success(res, null, 'Task deleted successfully');
        } catch (error) {
            next(error);
        }
    }

    /**
     * @desc    Get dashboard analytics
     * @route   GET /api/admin/analytics
     * @access  Private (Admin only)
     */
    async getDashboardAnalytics(req, res, next) {
        try {
            const stats = await analyticsService.getDashboardStats();

            return ApiResponse.success(res, stats, 'Analytics retrieved successfully');
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new AdminController();
