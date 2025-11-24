# Task Manager - Backend API

A production-ready RESTful API for task management with advanced features including JWT authentication, role-based access control, Redis caching, and comprehensive API documentation.

## 🚀 Features

- ✅ JWT Authentication with Refresh Token Rotation
- ✅ Role-Based Access Control (Admin & User)
- ✅ Advanced Task CRUD with Filtering, Sorting & Pagination
- ✅ In-Memory Caching for Optimized Performance
- ✅ Comprehensive Security (Helmet, Rate Limiting, XSS Protection)
- ✅ Input Validation using Joi
- ✅ Advanced Logging (Winston + Morgan)
- ✅ Swagger API Documentation
- ✅ MongoDB with Optimized Indexes
- ✅ Jest Testing Suite
- ✅ Admin Panel for User & Task Management
- ✅ Dashboard Analytics

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env
```

Edit `.env` file with your configuration:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/task-manager
JWT_ACCESS_SECRET=your-super-secret-access-token
JWT_REFRESH_SECRET=your-super-secret-refresh-token
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d
CORS_ORIGIN=http://localhost:5173
```

4. **Start MongoDB**
```bash
mongod
```

5. **Run the application**
```bash
# Development
npm run dev

# Production
npm start
```

## 📚 API Documentation

Once the server is running, access the Swagger documentation at:
```
http://localhost:5000/api-docs
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user

### Tasks
- `POST /api/tasks` - Create task
- `GET /api/tasks` - Get all tasks (with filters)
- `GET /api/tasks/:id` - Get single task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `GET /api/tasks/status/:status` - Get tasks by status

### Admin
- `GET /api/admin/users` - Get all users
- `GET /api/admin/users/:id` - Get user by ID
- `POST /api/admin/users` - Create user
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/tasks` - Get all tasks (all users)
- `DELETE /api/admin/tasks/:id` - Delete any task
- `GET /api/admin/analytics` - Get dashboard analytics

### Users
- `GET /api/users/stats` - Get user statistics

## 🧪 Testing

Run tests with coverage:
```bash
npm test
```

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/          # Configuration files
│   │   ├── database.js
│   │   ├── redis.js
│   │   └── swagger.js
│   ├── controllers/     # Route controllers
│   │   ├── auth.controller.js
│   │   ├── task.controller.js
│   │   ├── admin.controller.js
│   │   └── user.controller.js
│   ├── middlewares/     # Custom middlewares
│   │   ├── auth.js
│   │   ├── validate.js
│   │   ├── errorHandler.js
│   │   └── cache.js
│   ├── models/          # Mongoose models
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/          # API routes
│   │   ├── auth.routes.js
│   │   ├── task.routes.js
│   │   ├── admin.routes.js
│   │   └── user.routes.js
│   ├── services/        # Business logic
│   │   ├── auth.service.js
│   │   ├── task.service.js
│   │   └── analytics.service.js
│   ├── utils/           # Utility functions
│   │   ├── logger.js
│   │   └── ApiResponse.js
│   ├── validations/     # Joi validation schemas
│   │   ├── auth.validation.js
│   │   ├── task.validation.js
│   │   └── admin.validation.js
│   └── app.js           # Express app
├── tests/               # Jest tests
│   ├── auth.test.js
│   └── task.test.js
├── .env.example
├── .gitignore
├── jest.config.js
├── package.json
└── server.js            # Entry point
```

## 🔐 Security Features

- **Helmet** - Secure HTTP headers
- **Rate Limiting** - Prevent brute force attacks
- **XSS Protection** - Prevent cross-site scripting
- **MongoDB Sanitization** - Prevent NoSQL injection
- **JWT** - Secure token-based authentication
- **Bcrypt** - Password hashing

## 🚀 Deployment

### Environment Variables for Production
```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/task-manager
REDIS_HOST=your-redis-host.com
REDIS_PORT=6379
REDIS_PASSWORD=your-redis-password
CORS_ORIGIN=https://your-frontend-domain.com
```

### Deployment Platforms

**Render / Railway**
1. Create new web service
2. Connect GitHub repository
3. Set environment variables
4. Deploy

**AWS EC2**
1. Launch EC2 instance
2. Install Node.js, MongoDB, Redis
3. Clone repository
4. Setup PM2 for process management
5. Configure nginx as reverse proxy

## 📝 Best Practices

- Input validation on all endpoints
- Error handling with proper HTTP status codes
- Structured logging for debugging
- Database indexes for query optimization
- Caching for frequently accessed data
- Refresh token rotation for security
- API documentation kept up-to-date

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes
4. Write tests
5. Submit pull request

## 📄 License

MIT

## 👨‍💻 Author

Your Name

## 📞 Support

For support, email support@taskmanager.com
