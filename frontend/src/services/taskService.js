import api from './api';

const taskService = {
    /**
     * Create a new task
     */
    async createTask(taskData) {
        const response = await api.post('/tasks', taskData);
        return response.data;
    },

    /**
     * Get all tasks with filters
     */
    async getAllTasks(filters = {}) {
        const params = new URLSearchParams(filters).toString();
        const response = await api.get(`/tasks?${params}`);
        return response.data;
    },

    /**
     * Get single task by ID
     */
    async getTaskById(id) {
        const response = await api.get(`/tasks/${id}`);
        return response.data;
    },

    /**
     * Update task
     */
    async updateTask(id, taskData) {
        const response = await api.put(`/tasks/${id}`, taskData);
        return response.data;
    },

    /**
     * Delete task
     */
    async deleteTask(id) {
        const response = await api.delete(`/tasks/${id}`);
        return response.data;
    },

    /**
     * Get tasks by status
     */
    async getTasksByStatus(status) {
        const response = await api.get(`/tasks/status/${status}`);
        return response.data;
    },
};

export default taskService;
