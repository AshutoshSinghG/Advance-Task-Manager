const Joi = require('joi');

/**
 * Validation schema for user registration
 */
const registerSchema = Joi.object({
    name: Joi.string().min(2).max(50).trim().required().messages({
        'string.empty': 'Name is required',
        'string.min': 'Name must be at least 2 characters',
        'string.max': 'Name cannot exceed 50 characters',
    }),
    email: Joi.string().email().lowercase().trim().required().messages({
        'string.empty': 'Email is required',
        'string.email': 'Please provide a valid email',
    }),
    password: Joi.string().min(6).required().messages({
        'string.empty': 'Password is required',
        'string.min': 'Password must be at least 6 characters',
    }),
    role: Joi.string().valid('user', 'admin').default('user'),
});

/**
 * Validation schema for user login
 */
const loginSchema = Joi.object({
    email: Joi.string().email().lowercase().trim().required().messages({
        'string.empty': 'Email is required',
        'string.email': 'Please provide a valid email',
    }),
    password: Joi.string().required().messages({
        'string.empty': 'Password is required',
    }),
});

/**
 * Validation schema for refresh token
 */
const refreshTokenSchema = Joi.object({
    refreshToken: Joi.string().required().messages({
        'string.empty': 'Refresh token is required',
    }),
});

module.exports = {
    registerSchema,
    loginSchema,
    refreshTokenSchema,
};
