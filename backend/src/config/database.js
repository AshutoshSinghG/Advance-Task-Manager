const mongoose = require('mongoose');
const logger = require('../utils/logger');

/**
 * Connect to MongoDB with retry logic
 */
const connectDB = async () => {
    const maxRetries = 5;
    let retries = 0;

    while (retries < maxRetries) {
        try {
            const conn = await mongoose.connect(process.env.MONGODB_URI, {
                // Modern MongoDB connection options
                serverSelectionTimeoutMS: 5000,
                socketTimeoutMS: 45000,
            });

            logger.info(`MongoDB Connected: ${conn.connection.host}`);

            // Create indexes for optimization
            await createIndexes();

            return conn;
        } catch (error) {
            retries++;
            logger.error(`MongoDB connection attempt ${retries} failed:`, error.message);

            if (retries === maxRetries) {
                logger.error('Max retries reached. Could not connect to MongoDB.');
                process.exit(1);
            }

            // Wait before retrying (exponential backoff)
            const delay = Math.min(1000 * Math.pow(2, retries), 10000);
            logger.info(`Retrying in ${delay / 1000} seconds...`);
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
};

/**
 * Create database indexes for optimized queries
 */
const createIndexes = async () => {
    try {
        const db = mongoose.connection.db;

        // User indexes
        await db.collection('users').createIndex({ email: 1 }, { unique: true });

        // Task indexes
        await db.collection('tasks').createIndex({ createdBy: 1 });
        await db.collection('tasks').createIndex({ status: 1 });
        await db.collection('tasks').createIndex({ priority: 1 });
        await db.collection('tasks').createIndex({ dueDate: 1 });
        await db.collection('tasks').createIndex({
            title: 'text',
            description: 'text'
        });

        logger.info('Database indexes created successfully');
    } catch (error) {
        logger.error('Error creating indexes:', error.message);
    }
};

/**
 * Handle MongoDB connection events
 */
mongoose.connection.on('error', (err) => {
    logger.error('MongoDB connection error:', err);
});

mongoose.connection.on('disconnected', () => {
    logger.warn('MongoDB disconnected. Attempting to reconnect...');
});

process.on('SIGINT', async () => {
    await mongoose.connection.close();
    logger.info('MongoDB connection closed due to application termination');
    process.exit(0);
});

module.exports = connectDB;
