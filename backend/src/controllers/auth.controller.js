const authService = require('../services/auth.service');
const ApiResponse = require('../utils/ApiResponse');
const logger = require('../utils/logger');

/**
 * Controller for authentication operations
 */
class AuthController {
    /**
     * @desc    Register a new user
     * @route   POST /api/auth/register
     * @access  Public
     */
    async register(req, res, next) {
        try {
            const result = await authService.register(req.body);

            return ApiResponse.created(
                res,
                result,
                'User registered successfully'
            );
        } catch (error) {
            next(error);
        }
    }

    /**
     * @desc    Login user
     * @route   POST /api/auth/login
     * @access  Public
     */
    async login(req, res, next) {
        try {
            const { email, password } = req.body;
            const result = await authService.login(email, password);

            return ApiResponse.success(
                res,
                result,
                'Login successful'
            );
        } catch (error) {
            // Return 401 for invalid credentials
            if (error.message === 'Invalid credentials') {
                return ApiResponse.error(res, error.message, 401);
            }
            next(error);
        }
    }

    /**
     * @desc    Logout user
     * @route   POST /api/auth/logout
     * @access  Private
     */
    async logout(req, res, next) {
        try {
            const { refreshToken } = req.body;
            const result = await authService.logout(req.user._id, refreshToken);

            return ApiResponse.success(
                res,
                result,
                'Logged out successfully'
            );
        } catch (error) {
            next(error);
        }
    }

    /**
     * @desc    Refresh access token
     * @route   POST /api/auth/refresh
     * @access  Public
     */
    async refresh(req, res, next) {
        try {
            const { refreshToken } = req.body;
            const result = await authService.refreshAccessToken(refreshToken);

            return ApiResponse.success(
                res,
                result,
                'Token refreshed successfully'
            );
        } catch (error) {
            if (error.message === 'Invalid refresh token') {
                return ApiResponse.error(res, error.message, 401);
            }
            next(error);
        }
    }

    /**
     * @desc    Get current user
     * @route   GET /api/auth/me
     * @access  Private
     */
    async getCurrentUser(req, res, next) {
        try {
            const user = await authService.getCurrentUser(req.user._id);

            return ApiResponse.success(
                res,
                { user },
                'User retrieved successfully'
            );
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new AuthController();
