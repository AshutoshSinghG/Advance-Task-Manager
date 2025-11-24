/**
 * Simple in-memory cache middleware (no Redis required)
 * For production, consider using Redis or Memcached
 */

const cache = {};

/**
 * Cache middleware for GET requests
 * Caches responses in memory with configurable expiry
 */
const cacheMiddleware = (expiryInSeconds = 300) => {
    return async (req, res, next) => {
        // Only cache GET requests
        if (req.method !== 'GET') {
            return next();
        }

        try {
            // Generate cache key from URL and query params
            const cacheKey = `${req.originalUrl}:${req.user?._id || 'guest'}`;

            // Try to get cached data
            const cachedData = cache[cacheKey];

            if (cachedData && cachedData.expiresAt > Date.now()) {
                console.log(`Cache hit: ${cacheKey}`);
                return res.status(200).json(cachedData.data);
            }

            // Store original res.json function
            const originalJson = res.json.bind(res);

            // Override res.json to cache the response
            res.json = function (data) {
                // Only cache successful responses
                if (res.statusCode >= 200 && res.statusCode < 300) {
                    cache[cacheKey] = {
                        data,
                        expiresAt: Date.now() + expiryInSeconds * 1000,
                    };
                    console.log(`Cache set: ${cacheKey}`);
                }

                // Call original json method
                return originalJson(data);
            };

            next();
        } catch (error) {
            console.error('Cache middleware error:', error.message);
            // Continue without caching on error
            next();
        }
    };
};

/**
 * Clear all cache
 */
const clearCache = () => {
    Object.keys(cache).forEach(key => delete cache[key]);
    console.log('All cache cleared');
};

/**
 * Delete cache by pattern
 */
const deleteCache = (pattern) => {
    const keys = Object.keys(cache).filter(key => {
        if (pattern.includes('*')) {
            const regex = new RegExp(pattern.replace(/\*/g, '.*'));
            return regex.test(key);
        }
        return key === pattern;
    });

    keys.forEach(key => delete cache[key]);
    console.log(`Deleted ${keys.length} cache entries`);
};

module.exports = cacheMiddleware;
module.exports.clearCache = clearCache;
module.exports.deleteCache = deleteCache;
