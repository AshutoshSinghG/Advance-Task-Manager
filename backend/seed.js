require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');
const logger = require('./src/utils/logger');

const seedUsers = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        logger.info('Connected to MongoDB');

        // Clear existing users if any
        const deletedCount = await User.deleteMany({});
        logger.info(`Cleared ${deletedCount.deletedCount} existing users`);

        // Create admin user
        const adminUser = await User.create({
            name: 'Admin User',
            email: 'admin@example.com',
            password: 'admin123',
            role: 'admin',
        });
        logger.info('✅ Admin user created:', adminUser.email);

        // Create regular user
        const regularUser = await User.create({
            name: 'John Doe',
            email: 'user@example.com',
            password: 'user123',
            role: 'user',
        });
        logger.info('✅ Regular user created:', regularUser.email);

        logger.info('\n🎉 Database seeded successfully!');
        logger.info('\n📧 Demo Credentials:');
        logger.info('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        logger.info('Admin:');
        logger.info('  Email: admin@example.com');
        logger.info('  Password: admin123');
        logger.info('\nUser:');
        logger.info('  Email: user@example.com');
        logger.info('  Password: user123');
        logger.info('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

        process.exit(0);
    } catch (error) {
        logger.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedUsers();
