const taskService = require('../services/task.service');
const ApiResponse = require('../utils/ApiResponse');
const logger = require('../utils/logger');

/**
 * Controller for task operations
 */
class TaskController {
    /**
     * @desc    Create a new task
     * @route   POST /api/tasks
     * @access  Private
     */
    async createTask(req, res, next) {
        try {
            const task = await taskService.createTask(req.body, req.user._id);

            return ApiResponse.created(
                res,
                { task },
                'Task created successfully'
            );
        } catch (error) {
            next(error);
        }
    }

    /**
     * @desc    Get all tasks with filtering and pagination
     * @route   GET /api/tasks
     * @access  Private
     */
    async getAllTasks(req, res, next) {
        try {
            const result = await taskService.getAllTasks(
                req.query,
                req.user._id,
                req.user.role
            );

            return ApiResponse.success(
                res,
                result,
                'Tasks retrieved successfully'
            );
        } catch (error) {
            next(error);
        }
    }

    /**
     * @desc    Get single task by ID
     * @route   GET /api/tasks/:id
     * @access  Private
     */
    async getTaskById(req, res, next) {
        try {
            const task = await taskService.getTaskById(
                req.params.id,
                req.user._id,
                req.user.role
            );

            return ApiResponse.success(
                res,
                { task },
                'Task retrieved successfully'
            );
        } catch (error) {
            if (error.message === 'Task not found') {
                return ApiResponse.error(res, error.message, 404);
            }
            if (error.message === 'Access denied') {
                return ApiResponse.error(res, error.message, 403);
            }
            next(error);
        }
    }

    /**
     * @desc    Update task
     * @route   PUT /api/tasks/:id
     * @access  Private
     */
    async updateTask(req, res, next) {
        try {
            const task = await taskService.updateTask(
                req.params.id,
                req.body,
                req.user._id,
                req.user.role
            );

            return ApiResponse.success(
                res,
                { task },
                'Task updated successfully'
            );
        } catch (error) {
            if (error.message === 'Task not found') {
                return ApiResponse.error(res, error.message, 404);
            }
            if (error.message === 'Access denied') {
                return ApiResponse.error(res, error.message, 403);
            }
            next(error);
        }
    }

    /**
     * @desc    Delete task
     * @route   DELETE /api/tasks/:id
     * @access  Private
     */
    async deleteTask(req, res, next) {
        try {
            const result = await taskService.deleteTask(
                req.params.id,
                req.user._id,
                req.user.role
            );

            return ApiResponse.success(
                res,
                result,
                'Task deleted successfully'
            );
        } catch (error) {
            if (error.message === 'Task not found') {
                return ApiResponse.error(res, error.message, 404);
            }
            if (error.message === 'Access denied') {
                return ApiResponse.error(res, error.message, 403);
            }
            next(error);
        }
    }

    /**
     * @desc    Get tasks by status
     * @route   GET /api/tasks/status/:status
     * @access  Private
     */
    async getTasksByStatus(req, res, next) {
        try {
            const tasks = await taskService.getTasksByStatus(
                req.params.status,
                req.user._id,
                req.user.role
            );

            return ApiResponse.success(
                res,
                { tasks },
                `Tasks with status '${req.params.status}' retrieved successfully`
            );
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new TaskController();
