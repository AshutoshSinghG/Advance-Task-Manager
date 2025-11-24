const Joi = require('joi');

/**
 * Validation schema for creating a task
 */
const createTaskSchema = Joi.object({
    title: Joi.string().min(3).max(100).trim().required().messages({
        'string.empty': 'Title is required',
        'string.min': 'Title must be at least 3 characters',
        'string.max': 'Title cannot exceed 100 characters',
    }),
    description: Joi.string().max(1000).trim().required().messages({
        'string.empty': 'Description is required',
        'string.max': 'Description cannot exceed 1000 characters',
    }),
    status: Joi.string().valid('todo', 'in-progress', 'done').default('todo'),
    priority: Joi.string().valid('low', 'medium', 'high').default('medium'),
    dueDate: Joi.date().iso().min('now').required().messages({
        'date.base': 'Please provide a valid due date',
        'date.min': 'Due date must be in the future',
        'any.required': 'Due date is required',
    }),
});

/**
 * Validation schema for updating a task
 */
const updateTaskSchema = Joi.object({
    title: Joi.string().min(3).max(100).trim(),
    description: Joi.string().max(1000).trim(),
    status: Joi.string().valid('todo', 'in-progress', 'done'),
    priority: Joi.string().valid('low', 'medium', 'high'),
    dueDate: Joi.date().iso(),
}).min(1).messages({
    'object.min': 'At least one field must be provided for update',
});

/**
 * Validation schema for query parameters
 */
const querySchema = Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
    status: Joi.string().valid('todo', 'in-progress', 'done', '').allow(''),
    priority: Joi.string().valid('low', 'medium', 'high', '').allow(''),
    sortBy: Joi.string().valid('createdAt', 'updatedAt', 'dueDate', 'priority', 'status').default('createdAt'),
    sortOrder: Joi.string().valid('asc', 'desc').default('desc'),
    search: Joi.string().trim().allow(''),
});

/**
 * Validation schema for MongoDB ObjectId
 */
const objectIdSchema = Joi.object({
    id: Joi.string().regex(/^[0-9a-fA-F]{24}$/).required().messages({
        'string.pattern.base': 'Invalid task ID format',
        'any.required': 'Task ID is required',
    }),
});

module.exports = {
    createTaskSchema,
    updateTaskSchema,
    querySchema,
    objectIdSchema,
};
