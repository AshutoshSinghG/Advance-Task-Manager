const User = require('../models/User');
const jwt = require('jsonwebtoken');
const logger = require('../utils/logger');

/**
 * Service for authentication operations
 */
class AuthService {
    /**
     * Register a new user
     */
    async register(userData) {
        try {
            // Check if user already exists
            const existingUser = await User.findOne({ email: userData.email });
            if (existingUser) {
                throw new Error('Email already registered');
            }

            // Create new user
            const user = await User.create(userData);

            // Generate tokens
            const accessToken = user.generateAccessToken();
            const refreshToken = user.generateRefreshToken();

            // Save refresh token to database
            user.refreshTokens.push({ token: refreshToken });
            await user.save();

            logger.info(`New user registered: ${user.email}`);

            return {
                user: user.toJSON(),
                accessToken,
                refreshToken,
            };
        } catch (error) {
            logger.error('Registration error:', error.message);
            throw error;
        }
    }

    /**
     * Login user
     */
    async login(email, password) {
        try {
            // Find user and include password field
            const user = await User.findOne({ email }).select('+password');

            if (!user) {
                throw new Error('Invalid credentials');
            }

            // Check password
            const isPasswordValid = await user.comparePassword(password);

            if (!isPasswordValid) {
                throw new Error('Invalid credentials');
            }

            // Generate tokens
            const accessToken = user.generateAccessToken();
            const refreshToken = user.generateRefreshToken();

            // Save refresh token to database
            user.refreshTokens.push({ token: refreshToken });
            await user.save();

            logger.info(`User logged in: ${user.email}`);

            return {
                user: user.toJSON(),
                accessToken,
                refreshToken,
            };
        } catch (error) {
            logger.error('Login error:', error.message);
            throw error;
        }
    }

    /**
     * Logout user (invalidate refresh token)
     */
    async logout(userId, refreshToken) {
        try {
            const user = await User.findById(userId);

            if (!user) {
                throw new Error('User not found');
            }

            // Remove the refresh token from database
            user.refreshTokens = user.refreshTokens.filter(
                (rt) => rt.token !== refreshToken
            );
            await user.save();

            logger.info(`User logged out: ${user.email}`);

            return { message: 'Logged out successfully' };
        } catch (error) {
            logger.error('Logout error:', error.message);
            throw error;
        }
    }

    /**
     * Refresh access token using refresh token
     */
    async refreshAccessToken(refreshToken) {
        try {
            // Verify refresh token
            const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

            // Find user and check if refresh token exists
            const user = await User.findById(decoded.userId);

            if (!user) {
                throw new Error('Invalid refresh token');
            }

            const tokenExists = user.refreshTokens.some(
                (rt) => rt.token === refreshToken
            );

            if (!tokenExists) {
                throw new Error('Invalid refresh token');
            }

            // Generate new tokens (refresh token rotation)
            const newAccessToken = user.generateAccessToken();
            const newRefreshToken = user.generateRefreshToken();

            // Remove old refresh token and add new one
            user.refreshTokens = user.refreshTokens.filter(
                (rt) => rt.token !== refreshToken
            );
            user.refreshTokens.push({ token: newRefreshToken });
            await user.save();

            logger.info(`Access token refreshed for user: ${user.email}`);

            return {
                accessToken: newAccessToken,
                refreshToken: newRefreshToken,
            };
        } catch (error) {
            logger.error('Token refresh error:', error.message);
            throw error;
        }
    }

    /**
     * Get current user profile
     */
    async getCurrentUser(userId) {
        try {
            const user = await User.findById(userId);

            if (!user) {
                throw new Error('User not found');
            }

            return user.toJSON();
        } catch (error) {
            logger.error('Get current user error:', error.message);
            throw error;
        }
    }
}

module.exports = new AuthService();
