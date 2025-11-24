import api from './api';

const adminService = {
    /**
     * Get all users
     */
    async getAllUsers(filters = {}) {
        const params = new URLSearchParams(filters).toString();
        const response = await api.get(`/admin/users?${params}`);
        return response.data;
    },

    /**
     * Get user by ID
     */
    async getUserById(id) {
        const response = await api.get(`/admin/users/${id}`);
        return response.data;
    },

    /**
     * Create user
     */
    async createUser(userData) {
        const response = await api.post('/admin/users', userData);
        return response.data;
    },

    /**
     * Update user
     */
    async updateUser(id, userData) {
        const response = await api.put(`/admin/users/${id}`, userData);
        return response.data;
    },

    /**
     * Delete user
     */
    async deleteUser(id) {
        const response = await api.delete(`/admin/users/${id}`);
        return response.data;
    },

    /**
     * Get all tasks (admin view)
     */
    async getAllTasks(filters = {}) {
        const params = new URLSearchParams(filters).toString();
        const response = await api.get(`/admin/tasks?${params}`);
        return response.data;
    },

    /**
     * Delete task (admin)
     */
    async deleteTask(id) {
        const response = await api.delete(`/admin/tasks/${id}`);
        return response.data;
    },

    /**
     * Get dashboard analytics
     */
    async getDashboardAnalytics() {
        const response = await api.get('/admin/analytics');
        return response.data;
    },

    /**
     * Get user statistics
     */
    async getUserStats() {
        const response = await api.get('/users/stats');
        return response.data;
    },
};

export default adminService;
