import api from './api';

const authService = {
    /**
     * Register a new user
     */
    async register(userData) {
        const response = await api.post('/auth/register', userData);
        return response.data;
    },

    /**
     * Login user
     */
    async login(credentials) {
        const response = await api.post('/auth/login', credentials);
        return response.data;
    },

    /**
     * Logout user
     */
    async logout(refreshToken) {
        const response = await api.post('/auth/logout', { refreshToken });
        return response.data;
    },

    /**
     * Get current user
     */
    async getCurrentUser() {
        const response = await api.get('/auth/me');
        return response.data;
    },

    /**
     * Refresh access token
     */
    async refreshToken(refreshToken) {
        const response = await api.post('/auth/refresh', { refreshToken });
        return response.data;
    },
};

export default authService;
