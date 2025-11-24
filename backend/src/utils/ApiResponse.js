/**
 * Standardized API Response Wrapper
 * Ensures consistent response format across all endpoints
 */
class ApiResponse {
    constructor(statusCode, data, message = 'Success') {
        this.statusCode = statusCode;
        this.success = statusCode < 400;
        this.message = message;
        this.data = data;
    }

    /**
     * Send success response
     */
    static success(res, data, message = 'Success', statusCode = 200) {
        return res.status(statusCode).json(new ApiResponse(statusCode, data, message));
    }

    /**
     * Send error response
     */
    static error(res, message = 'Error', statusCode = 500, data = null) {
        return res.status(statusCode).json(new ApiResponse(statusCode, data, message));
    }

    /**
     * Send created response
     */
    static created(res, data, message = 'Resource created successfully') {
        return res.status(201).json(new ApiResponse(201, data, message));
    }

    /**
     * Send no content response
     */
    static noContent(res) {
        return res.status(204).send();
    }
}

module.exports = ApiResponse;
