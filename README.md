# 🚀 Task Manager - MERN Stack

A comprehensive, production-ready task management system built with the MERN stack (MongoDB, Express.js, React, Node.js), featuring JWT authentication, role-based access control, Redis caching, and a modern admin panel.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![MongoDB](https://img.shields.io/badge/mongodb-%3E%3D6.0.0-green.svg)

## ✨ Key Features

### Backend
- 🔐 JWT Authentication with Refresh Token Rotation
- 👥 Role-Based Access Control (Admin & User)
- 📝 Advanced Task CRUD Operations
- 🔍 Filtering, Sorting, Pagination & Search
- 💾 In-Memory Caching for Performance
- 🛡️ Comprehensive Security (Helmet, Rate Limiting, XSS Prevention)
- ✅ Input Validation with Joi
- 📊 Dashboard Analytics
- 📚 Swagger API Documentation
- 🧪 Jest Testing Suite
- 📝 Advanced Logging (Winston + Morgan)

### Frontend
- ⚛️ Modern React with Hooks
- 🎨 Beautiful UI with TailwindCSS
- 🔒 Protected Routes
- 👤 User Dashboard with Task Management
- 👨‍💼 **Complete Admin Panel:**
  - 📊 Analytics Dashboard
  - 👥 Full User Management (CRUD)
  - 📝 All Tasks View with Filters
- 🔔 Toast Notifications
- 📱 Fully Responsive Design
- ⚡ Fast and Optimized

## 🌱 Quick Setup with Demo Data

The project includes a database seeder for quick testing:

```bash
cd backend
node seed.js
```

**Demo Credentials:**
- **Admin**: admin@example.com / admin123
- **User**: user@example.com / user123

## 📸 Screenshots

![Dashboard]
(Add screenshots here)

## 🏗️ Architecture

```
Task Manager/
├── backend/           # Node.js + Express API
│   ├── src/
│   │   ├── config/    # Configuration
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── validations/
│   └── tests/
│
└── frontend/          # React Application
    ├── src/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   ├── services/
    │   └── utils/
git clone <repository-url>
cd task-manager
```

2. **Backend Setup**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm run dev
```

3. **Seed Database (Optional but Recommended)**
```bash
cd backend
node seed.js  # Creates demo admin and user accounts
```

4. **Frontend Setup**
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with backend URL
npm run dev
```

4. **Access the Application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- API Documentation: http://localhost:5000/api-docs

## 🔑 Demo Credentials

**Admin Account**
- Email: admin@example.com
- Password: admin123

**User Account**
- Email: user@example.com
- Password: user123

## 📚 API Documentation

Full API documentation is available via Swagger UI at `/api-docs` when the backend is running.

### Main Endpoints

**Authentication**
- POST `/api/auth/register` - Register
- POST `/api/auth/login` - Login
- POST `/api/auth/refresh` - Refresh token
- POST `/api/auth/logout` - Logout

**Tasks**
- GET `/api/tasks` - Get all tasks
- POST `/api/tasks` - Create task
- PUT `/api/tasks/:id` - Update task
- DELETE `/api/tasks/:id` - Delete task

**Admin (Role: Admin)**
- GET `/api/admin/users` - Get all users
- POST `/api/admin/users` - Create user
- PUT `/api/admin/users/:id` - Update user
- DELETE `/api/admin/users/:id` - Delete user
- GET `/api/admin/tasks` - Get all tasks (all users)
- DELETE `/api/admin/tasks/:id` - Delete any task
- GET `/api/admin/analytics` - Get analytics

## 🧪 Testing

```bash
cd backend
npm test
```

## 📦 Deployment

### Backend Deployment (Render/Railway/Heroku)

1. Set environment variables
2. Connect repository
3. Deploy

### Frontend Deployment (Vercel/Netlify)

```bash
cd frontend
npm run build
# Deploy dist folder
```

## 🔒 Security Features

- Password hashing with bcrypt
- JWT with refresh token rotation
- HTTP security headers (Helmet)
- Rate limiting
- XSS protection
- MongoDB injection prevention
- CORS configuration
- Request validation

## 📈 Scalability

For detailed scalability strategies, see [SCALABILITY.md](SCALABILITY.md)

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT
- **Validation**: Joi
- **Testing**: Jest + Supertest
- **Documentation**: Swagger
- **Logging**: Winston + Morgan

### Frontend
- **Library**: React 18
- **Styling**: TailwindCSS
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Build Tool**: Vite
- **Notifications**: React Hot Toast

## 📝 Environment Variables

### Backend (.env)
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/task-manager
JWT_ACCESS_SECRET=your-secret-key
JWT_REFRESH_SECRET=your-refresh-secret
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername]
- Email: your.email@example.com

## 🙏 Acknowledgments

- MongoDB for the excellent database
- Redis for caching capabilities
- The React and Express communities

## 📞 Support

For support, please email support@taskmanager.com or open an issue in the repository.

---

Made with ❤️ for modern web development
