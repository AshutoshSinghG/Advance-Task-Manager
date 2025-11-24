# Task Manager - Frontend

A modern, responsive React application for task management with TailwindCSS, authentication, and role-based access control.

## 🚀 Features

- ✅ Modern UI with TailwindCSS
- ✅ JWT Authentication with Auto Token Refresh
- ✅ Protected Routes with Role-Based Access
- ✅ Task Management (CRUD Operations)
- ✅ Advanced Filtering, Sorting & Pagination
- ✅ Real-time Toast Notifications
- ✅ Admin Panel with Analytics
- ✅ Responsive Design
- ✅ Form Validation
- ✅ Loading States

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Backend API running

## 🛠️ Installation

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env
```

Edit `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

4. **Run the application**
```bash
# Development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will be available at `http://localhost:5173`

## 📱 Pages

### Public Pages
- **Login** (`/login`) - User authentication
- **Register** (`/register`) - User registration

### Protected Pages
- **Dashboard** (`/dashboard`) - User task management
- **Admin Panel** (`/admin`) - Admin dashboard with analytics (Admin only)
- **User Management** (`/admin/users`) - Manage users (Admin only)
- **All Tasks** (`/admin/tasks`) - View all tasks from all users (Admin only)

## 🎨 UI Components

- **Navbar** - Navigation with user info and logout
- **TaskCard** - Individual task display with actions
- **TaskForm** - Create/Edit task form with validation
- **TaskFilters** - Search, filter, and sort controls
- **ProtectedRoute** - Authentication guard
- **AdminRoute** - Admin authorization guard

## 🔒 Demo Credentials

**Admin Account**
- Email: admin@example.com
- Password: admin123

**User Account**
- Email: user@example.com
- Password: user123

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/     # Reusable components
│   │   ├── admin/
│   │   │   └── AdminRoute.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── TaskCard.jsx
│   │   ├── TaskFilters.jsx
│   │   └── TaskForm.jsx
│   ├── context/        # Context providers
│   │   └── AuthContext.jsx
│   ├── pages/          # Page components
│   │   ├── admin/
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── AdminLayout.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── services/       # API services
│   │   ├── adminService.js
│   │   ├── api.js
│   │   ├── authService.js
│   │   └── taskService.js
│   ├── App.jsx         # Main app component
│   ├── index.css       # Global styles
│   └── main.jsx        # Entry point
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## 🎨 Styling

The application uses TailwindCSS with custom utility classes:

### Custom Button Classes
- `btn-primary` - Primary action button
- `btn-secondary` - Secondary action button
- `btn-danger` - Destructive action button

### Custom Badge Classes
- `badge-todo`, `badge-in-progress`, `badge-done` - Task status badges
- `badge-low`, `badge-medium`, `badge-high` - Priority badges

## 🚀 Deployment

### Vercel
```bash
npm run build
vercel --prod
```

### Netlify
```bash
npm run build
# Upload dist folder to Netlify
```

### Environment Variables for Production
Set `VITE_API_URL` to your production backend URL.

## 🔄 State Management

- **AuthContext** - Authentication state and user management
- React useState/useEffect for local component state

## 🔐 Security

- JWT tokens stored in localStorage
- Automatic token refresh on expiry
- Protected routes with redirect to login
- Role-based access control
- XSS-safe form inputs

## 📝 Best Practices

- Component-based architecture
- Separation of concerns (services, components, pages)
- Reusable UI components
- Form validation
- Error handling with toast notifications
- Loading states for better UX
- Responsive design for all devices

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes
4. Test thoroughly
5. Submit pull request

## 📄 License

MIT

## 👨‍💻 Author

Your Name
