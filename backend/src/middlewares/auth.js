const jwt = require('jsonwebtoken');
const User = require('../models/User');
const logger = require('../utils/logger');
const ApiResponse = require('../utils/ApiResponse');

/**
 * Middleware to verify JWT access token
 */
const authenticate = async (req, res, next) => {
    try {
        // Get token from header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return ApiResponse.error(
                res,
                'Access denied. No token provided.',
                401
            );
        }

        const token = authHeader.substring(7); // Remove 'Bearer ' prefix

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

        // Get user from database
        const user = await User.findById(decoded.userId).select('-password -refreshTokens');

        if (!user) {
            return ApiResponse.error(
                res,
                'Invalid token. User not found.',
                401
            );
        }

        // Attach user to request object
        req.user = user;
        next();
    } catch (error) {
        logger.error('Authentication error:', error.message);

        if (error.name === 'JsonWebTokenError') {
            return ApiResponse.error(res, 'Invalid token.', 401);
        }

        if (error.name === 'TokenExpiredError') {
            return ApiResponse.error(res, 'Token expired.', 401);
        }

        return ApiResponse.error(res, 'Authentication failed.', 401);
    }
};

/**
 * Middleware to check if user has required role
 */
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return ApiResponse.error(
                res,
                'Authentication required.',
                401
            );
        }

        if (!roles.includes(req.user.role)) {
            logger.warn(`Unauthorized access attempt by user ${req.user._id} with role ${req.user.role}`);
            return ApiResponse.error(
                res,
                'Access denied. Insufficient permissions.',
                403
            );
        }

        next();
    };
};

module.exports = {
    authenticate,
    authorize,
};
