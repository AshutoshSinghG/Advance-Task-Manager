const Joi = require('joi');

/**
 * Validation schema for creating/updating user (admin only)
 */
const createUserSchema = Joi.object({
    name: Joi.string().min(2).max(50).trim().required(),
    email: Joi.string().email().lowercase().trim().required(),
    password: Joi.string().min(6).required(),
    role: Joi.string().valid('user', 'admin').default('user'),
});

const updateUserSchema = Joi.object({
    name: Joi.string().min(2).max(50).trim(),
    email: Joi.string().email().lowercase().trim(),
    password: Joi.string().min(6),
    role: Joi.string().valid('user', 'admin'),
}).min(1);

/**
 * Validation schema for user query parameters
 */
const userQuerySchema = Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
    role: Joi.string().valid('user', 'admin'),
    search: Joi.string().trim(),
    sortBy: Joi.string().valid('createdAt', 'name', 'email').default('createdAt'),
    sortOrder: Joi.string().valid('asc', 'desc').default('desc'),
});

module.exports = {
    createUserSchema,
    updateUserSchema,
    userQuerySchema,
};
