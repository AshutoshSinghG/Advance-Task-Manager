const analyticsService = require('../services/analytics.service');
const ApiResponse = require('../utils/ApiResponse');

/**
 * Controller for user profile operations
 */
class UserController {
    /**
     * @desc    Get user statistics
     * @route   GET /api/users/stats
     * @access  Private
     */
    async getUserStats(req, res, next) {
        try {
            const stats = await analyticsService.getUserStats(req.user._id);

            return ApiResponse.success(res, stats, 'User statistics retrieved successfully');
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new UserController();
