const logger = require('../utils/logger');

/**
 * Validation middleware factory
 * Creates middleware for validating request data against Joi schema
 */
const validate = (schema, source = 'body') => {
    return (req, res, next) => {
        const dataToValidate = req[source];

        const { error, value } = schema.validate(dataToValidate, {
            abortEarly: false, // Return all errors
            stripUnknown: true, // Remove unknown fields
        });

        if (error) {
            const errors = error.details.map((detail) => ({
                field: detail.path.join('.'),
                message: detail.message,
            }));

            logger.warn('Validation error:', { errors, source });

            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                statusCode: 400,
                errors,
            });
        }

        // Replace request data with validated and sanitized data
        req[source] = value;
        next();
    };
};

module.exports = validate;
